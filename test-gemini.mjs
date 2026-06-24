const geminiApiKey = 'AQ.Ab8RN6K5p58qvb62ZcGCmkx5MJYAEnqIYchltXdNy-Lrmg8T4w'

const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${geminiApiKey}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: 'Say hello' }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 150 },
  }),
})

console.log('Status:', res.status)
const decoder = new TextDecoder()
for await (const chunk of res.body) {
  console.log(decoder.decode(chunk))
}
