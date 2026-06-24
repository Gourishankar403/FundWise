import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

type MatchChunk = {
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

type FinnyRequest = {
  question?: string
  topK?: number
  mode?: 'lesson' | 'news'
}

type Intent = 'lesson' | 'news' | 'finance_general' | 'off_topic'

// ─── Embedding Cache ──────────────────────────────────────────────────────────
// Module-level map lives for the lifetime of the warm isolate.
// Repeated/similar questions skip the OpenAI embeddings call entirely.
const embeddingCache = new Map<string, number[]>()
const CACHE_MAX_SIZE = 200

// ─── Intent Inference (zero API calls) ───────────────────────────────────────
// Uses the `mode` field the client already sends. Only runs a cheap keyword
// check to catch off-topic questions — no extra LLM call needed.
const OFF_TOPIC_SIGNALS = [
  'weather', 'recipe', 'movie', 'song', 'lyrics', 'sports', 'game',
  'poem', 'joke', 'celebrity', 'dating', 'travel', 'food', 'workout',
  'fitness', 'politics', 'election', 'war', 'religion', 'horoscope',
]
const FINANCE_OVERRIDES = [
  'stock', 'invest', 'market', 'financ', 'money', 'crypto', 'budget',
  'tax', 'bank', 'fund', 'portfolio', 'dividend', 'bond', 'equity',
]

function inferIntent(question: string, mode: 'lesson' | 'news'): Intent {
  const q = question.toLowerCase()
  const hasFinanceSignal = FINANCE_OVERRIDES.some((kw) => q.includes(kw))
  const hasOffTopicSignal = OFF_TOPIC_SIGNALS.some((kw) => q.includes(kw))
  if (hasOffTopicSignal && !hasFinanceSignal) return 'off_topic'
  return mode
}

// ─── Embedding (with LRU-style cache) ────────────────────────────────────────

async function getEmbedding(question: string, apiKey: string): Promise<number[]> {
  const cacheKey = question.toLowerCase().trim()

  if (embeddingCache.has(cacheKey)) {
    console.log('embedding: cache hit')
    return embeddingCache.get(cacheKey)!
  }

  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'text-embedding-3-small',
      input: question,
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Embedding request failed: ${response.status} ${errText}`)
  }

  const json = await response.json()
  const embedding = json?.data?.[0]?.embedding

  if (!Array.isArray(embedding)) throw new Error('Invalid embedding response format')

  // Evict oldest entry when at capacity
  if (embeddingCache.size >= CACHE_MAX_SIZE) {
    embeddingCache.delete(embeddingCache.keys().next().value)
  }
  embeddingCache.set(cacheKey, embedding as number[])

  return embedding as number[]
}

// ─── System Prompts ───────────────────────────────────────────────────────────

const SYSTEM_PROMPTS: Record<Exclude<Intent, 'off_topic'>, string> = {
  lesson: `You are Finny, a finance tutor. Answer in 2-3 short sentences maximum.
- Use provided context as the primary source.
- Be clear and beginner-friendly.
- Do NOT give personalized investment advice.
- Only say "Sorry, Finny cannot help you with that" if completely unrelated to finance.`,

  news: `You are Finny, a finance tutor. Answer in 2-3 short sentences maximum.
- Use provided context as the primary source.
- Explain news events in plain, simple language.
- Do NOT make market predictions or give personalized investment advice.
- Only say "Sorry, Finny cannot help you with that" if completely unrelated to finance.`,

  finance_general: `You are Finny, a friendly finance tutor. Answer in 2-3 short sentences maximum.
- Be conversational and practical.
- Do NOT give personalized investment advice.
- Only say "Sorry, Finny cannot help you with that" if completely unrelated to finance.`,
}

// ─── Streaming Answer Generation ─────────────────────────────────────────────

function buildStreamResponse(
  question: string,
  contextChunks: MatchChunk[],
  intent: Exclude<Intent, 'off_topic'>,
  geminiApiKey: string,
  meta: Record<string, unknown>,
): Response {
  // Trim chunks to 400 chars each — preserves relevant context, cuts token count
  const contextText = contextChunks
    .map((chunk, i) => `[${i + 1}] ${chunk.chunk_text.trim().slice(0, 400)}`)
    .join('\n\n')

  const { readable, writable } = new TransformStream()
  const writer = writable.getWriter()
  const encoder = new TextEncoder()

  ;(async () => {
    try {
      const systemPrompt = SYSTEM_PROMPTS[intent]
      const promptText = `${systemPrompt}\n\nQuestion: ${question}\n\nContext:\n${contextText}`

      const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:streamGenerateContent?alt=sse&key=${geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: promptText }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 1500 },
        }),
      })

      if (!geminiRes.ok || !geminiRes.body) {
        const err = await geminiRes.text()
        await writer.write(encoder.encode(`data: ${JSON.stringify({ type: 'error', error: err })}\n\n`))
        return
      }

      // Send intent + matches metadata immediately
      await writer.write(encoder.encode(`data: ${JSON.stringify({ type: 'meta', ...meta })}\n\n`))

      // Pipe Gemini SSE tokens straight through
      const reader = geminiRes.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          if (buffer) {
            try {
              const trimmed = buffer.trim()
              if (trimmed.startsWith('data:')) {
                const data = trimmed.slice(5).trim()
                if (data !== '[DONE]') {
                  const token = JSON.parse(data)?.candidates?.[0]?.content?.parts?.[0]?.text
                  if (token) {
                    await writer.write(encoder.encode(`data: ${JSON.stringify({ type: 'token', token })}\n\n`))
                  }
                }
              }
            } catch { /* skip */ }
          }
          await writer.write(encoder.encode('data: [DONE]\n\n'))
          break
        }

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed.startsWith('data:')) continue
          const data = trimmed.slice(5).trim()
          if (data === '[DONE]') continue
          
          try {
            const token = JSON.parse(data)?.candidates?.[0]?.content?.parts?.[0]?.text
            if (token) {
              await writer.write(encoder.encode(`data: ${JSON.stringify({ type: 'token', token })}\n\n`))
            }
          } catch { /* malformed SSE line — skip */ }
        }
      }
    } catch (err) {
      await writer.write(
        encoder.encode(`data: ${JSON.stringify({ type: 'error', error: err instanceof Error ? err.message : 'Stream error' })}\n\n`),
      )
    } finally {
      await writer.close()
    }
  })()

  return new Response(readable, {
    headers: {
      ...corsHeaders,
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}

// ─── Main Handler ─────────────────────────────────────────────────────────────

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const supabaseServiceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const openAiApiKey = Deno.env.get('OPENAI_API_KEY')
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY')

    if (!supabaseUrl || !supabaseServiceRoleKey) throw new Error('Missing Supabase env vars')
    if (!geminiApiKey) throw new Error('Missing GEMINI_API_KEY')

    const body = (await req.json()) as FinnyRequest
    const question = body?.question?.trim()
    const topK = Math.min(Math.max(body?.topK ?? 3, 1), 10)
    const mode = body?.mode === 'news' ? 'news' : 'lesson'

    if (!question) {
      return new Response(
        JSON.stringify({ success: false, error: 'Question is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // ✨ Step 1: Infer intent — zero cost, no API call ✨
    const intent = inferIntent(question, mode)

    if (intent === 'off_topic') {
      return new Response(
        JSON.stringify({
          success: true,
          intent,
          answer: "Sorry, Finny cannot help you with that",
          matches: [],
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // ✨ Step 2 & 3: Embed & RAG (Skipped for news) ✨
    let matchedChunks: MatchChunk[] = []
    
    if (intent !== 'news') {
      if (!openAiApiKey) throw new Error('Missing OPENAI_API_KEY for embeddings')
      
      const queryEmbedding = await getEmbedding(question, openAiApiKey)
      const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)

      const { data: chunks, error: matchError } = await supabase.rpc('match_level_chunks', {
        query_embedding_text: JSON.stringify(queryEmbedding),
        match_count: topK,
      })

      if (matchError) throw new Error(`match_level_chunks failed: ${matchError.message}`)

      matchedChunks = ((chunks ?? []) as MatchChunk[]).filter(
        (chunk) => Boolean(chunk.chunk_text?.trim()),
      )

      if (matchedChunks.length === 0) {
        return new Response(
          JSON.stringify({
            success: true,
            intent,
            answer: 'Sorry, Finny cannot help you with that',
            matches: [],
          }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        )
      }
    }

    // ✨ Step 4: Stream answer ✨
    return buildStreamResponse(question, matchedChunks, intent, geminiApiKey, {
      success: true,
      intent,
      matches: matchedChunks,
    })

  } catch (error) {
    console.error('finny-rag error:', error)
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }
})