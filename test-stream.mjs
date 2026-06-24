const geminiApiKey = 'AQ.Ab8RN6K5p58qvb62ZcGCmkx5MJYAEnqIYchltXdNy-Lrmg8T4w'

const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${geminiApiKey}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: 'Write a long story about a cat. At least 500 words.' }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 500 },
  }),
})

const reader = res.body.getReader()
const decoder = new TextDecoder()
let buffer = ''
let tokenCount = 0

while (true) {
  const { done, value } = await reader.read()
  if (done) break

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
        tokenCount++
        console.log(`Token ${tokenCount}:`, token.substring(0, 10).replace(/\n/g, '\\n') + '...')
      }
    } catch (e) { 
      console.error('Parse error on data:', data.substring(0, 50))
    }
  }
}
console.log('Total tokens:', tokenCount)
