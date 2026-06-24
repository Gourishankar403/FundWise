import fs from 'fs'

const rawSse = fs.readFileSync('raw_gemini.txt', 'utf8')
// Simulate the edge function reader
const chunks = [
  rawSse.substring(0, 150),
  rawSse.substring(150, 300),
  rawSse.substring(300, 450),
  rawSse.substring(450)
]

let buffer = ''
let tokens = []

for (const chunk of chunks) {
  buffer += chunk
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
        tokens.push(token)
      }
    } catch (e) { 
      console.log('PARSE ERROR on line:', line)
    }
  }
}
if (buffer) {
  const trimmed = buffer.trim()
  if (trimmed.startsWith('data:')) {
    const data = trimmed.slice(5).trim()
    if (data !== '[DONE]') {
      try {
        const token = JSON.parse(data)?.candidates?.[0]?.content?.parts?.[0]?.text
        if (token) {
          tokens.push(token)
        }
      } catch {}
    }
  }
}

console.log('Parsed tokens:', tokens)
console.log('Total text:', tokens.join(''))
