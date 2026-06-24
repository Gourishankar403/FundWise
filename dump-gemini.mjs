import fs from 'fs'
const geminiApiKey = 'AQ.Ab8RN6K5p58qvb62ZcGCmkx5MJYAEnqIYchltXdNy-Lrmg8T4w'

const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${geminiApiKey}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: 'Count from 1 to 10 slowly.' }] }],
    generationConfig: { temperature: 0.2 },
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
fs.writeFileSync('raw_gemini.txt', raw)
