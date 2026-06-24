import fs from 'fs'

const geminiApiKey = 'AQ.Ab8RN6K5p58qvb62ZcGCmkx5MJYAEnqIYchltXdNy-Lrmg8T4w'

const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${geminiApiKey}`)
const data = await res.json()

if (data.models) {
  for (const model of data.models) {
    console.log(model.name)
  }
} else {
  console.log(data)
}
