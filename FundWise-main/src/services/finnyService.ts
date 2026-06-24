import { supabase } from '../lib/supabase'

export type FinnyMode = 'lesson' | 'news'

export interface FinnyMatch {
  chunk_id: string
  level_id: string | null
  world_id: string | null
  difficulty: string | null
  is_premium: boolean | null
  is_boss_level: boolean | null
  order_index: number | null
  chunk_type: string | null
  chunk_text: string
  similarity: number
}

export interface FinnyResponse {
  answer: string
  matches: FinnyMatch[]
}

type AskFinnyOptions = {
  onToken?: (token: string) => void
}

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''

function extractPayload(data: unknown): Record<string, unknown> | null {
  if (!data || typeof data !== 'object') return null
  const maybeRecord = data as Record<string, unknown>
  if (maybeRecord.data && typeof maybeRecord.data === 'object') {
    return maybeRecord.data as Record<string, unknown>
  }
  return maybeRecord
}

async function parseSseResponse(
  response: Response,
  options?: AskFinnyOptions,
): Promise<FinnyResponse> {
  const processSseEvent = (
    eventText: string,
    onMeta: (nextMatches: FinnyMatch[]) => void,
    onToken: (token: string) => void,
    onError: (message: string) => void,
  ) => {
    const line = eventText
      .split('\n')
      .map((l) => l.trim())
      .find((l) => l.startsWith('data:'))

    if (!line) return

    const data = line.slice(5).trim()
    if (!data || data === '[DONE]') return

    let parsed: Record<string, unknown>
    try {
      parsed = JSON.parse(data) as Record<string, unknown>
    } catch {
      return
    }

    if (parsed.type === 'error') {
      onError(typeof parsed.error === 'string' ? parsed.error : 'Stream error')
      return
    }

    if (parsed.type === 'meta' && Array.isArray(parsed.matches)) {
      onMeta(parsed.matches as FinnyMatch[])
    }

    if (parsed.type === 'token' && typeof parsed.token === 'string') {
      onToken(parsed.token)
    }
  }

  let answer = ''
  let matches: FinnyMatch[] = []
  let streamError: string | null = null
  const onMeta = (nextMatches: FinnyMatch[]) => {
    matches = nextMatches
  }
  const onToken = (token: string) => {
    answer += token
    options?.onToken?.(token)
  }
  const onError = (message: string) => {
    streamError = message
  }

  const reader = response.body?.getReader()
  if (!reader) {
    const sseText = await response.text()
    for (const eventText of sseText.replace(/\r\n/g, '\n').split('\n\n')) {
      if (!eventText.trim()) continue
      processSseEvent(eventText, onMeta, onToken, onError)
    }
    const fallbackAnswer = answer.trim()
    if (!fallbackAnswer) {
      throw new Error(`Invalid Finny stream response: ${streamError || 'empty answer'}`)
    }
    return { answer: fallbackAnswer, matches }
  }

  const decoder = new TextDecoder()
  let buffer = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n')

      let boundary = buffer.indexOf('\n\n')
      while (boundary !== -1) {
        const eventText = buffer.slice(0, boundary)
        buffer = buffer.slice(boundary + 2)
        processSseEvent(eventText, onMeta, onToken, onError)
        boundary = buffer.indexOf('\n\n')
      }
    }
  } catch (err) {
    streamError = err instanceof Error ? err.message : 'Stream read error'
  }

  const remaining = buffer.trim()
  if (remaining) {
    processSseEvent(remaining, onMeta, onToken, onError)
  }

  const trimmedAnswer = answer.trim()
  if (!trimmedAnswer) {
    throw new Error(`Invalid Finny stream response: ${streamError || 'empty answer'}`)
  }

  if (streamError) {
    console.warn('Finny stream completed with partial output:', streamError)
  }

  return { answer: trimmedAnswer, matches }
}

export async function summarizeWithFinny(
  content: string,
  options?: AskFinnyOptions,
): Promise<FinnyResponse> {
  return askFinny(`Summarize the following news article:\n\n${content} in very simple language`, 'news', 5, options)
}

export async function askFinny(
  question: string,
  mode: FinnyMode = 'lesson',
  topK = 5,
  options?: AskFinnyOptions,
): Promise<FinnyResponse> {
  const trimmedQuestion = question.trim()

  if (!trimmedQuestion) {
    throw new Error('Question cannot be empty')
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables')
  }

  const { data: authData } = await supabase.auth.getSession()
  const accessToken = authData.session?.access_token

  const response = await fetch(`${supabaseUrl}/functions/v1/finny-rag`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream, application/json',
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken || supabaseAnonKey}`,
    },
    body: JSON.stringify({
      question: trimmedQuestion,
      mode,
      topK,
    }),
  })

  if (!response.ok) {
    let details = ''
    try {
      const errJson = await response.json()
      details =
        typeof errJson?.error === 'string'
          ? errJson.error
          : typeof errJson?.message === 'string'
            ? errJson.message
            : ''
    } catch {
      details = await response.text()
    }
    throw new Error(details || `Failed to fetch Finny response (${response.status})`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('text/event-stream')) {
    return parseSseResponse(response, options)
  }

  const json = await response.json()
  const payload = extractPayload(json)
  const answerCandidate = payload?.answer ?? payload?.response
  const answer = typeof answerCandidate === 'string' ? answerCandidate.trim() : ''
  const matches = Array.isArray(payload?.matches) ? (payload.matches as FinnyMatch[]) : []

  if (!answer) {
    const rawPayload =
      payload && typeof payload === 'object'
        ? JSON.stringify(payload).slice(0, 300)
        : String(payload)
    throw new Error(`Invalid Finny response: ${rawPayload}`)
  }

  return {
    answer,
    matches,
  }
}
