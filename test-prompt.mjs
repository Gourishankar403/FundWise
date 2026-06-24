import fs from 'fs'

const geminiApiKey = 'AQ.Ab8RN6K5p58qvb62ZcGCmkx5MJYAEnqIYchltXdNy-Lrmg8T4w'
const article = "Live Events\n\nas a Reliable and Trusted News Source Addas a Reliable and Trusted News Source Add Now!\n\n(You can now s..."

const promptText = `You are Finny, a finance tutor. Answer in 2-3 short sentences maximum.
- Use provided context as the primary source.
- Explain news events in plain, simple language.
- Do NOT make market predictions or give personalized investment advice.
- Only say "Sorry, Finny cannot help you with that" if completely unrelated to finance.

Question: Summarize the following news article:

${article} in very simple language

Context:
`

const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${geminiApiKey}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: promptText }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 150 },
  }),
})

const reader = res.body.getReader()
const decoder = new TextDecoder()
let raw = ''
while (true) {
  const { done, value } = await reader.read()
  if (done) break
  const chunk = decoder.decode(value)
  raw += chunk
  console.log("--- CHUNK ---")
  console.log(chunk)
}
