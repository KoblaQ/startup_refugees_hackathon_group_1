const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const OpenAI = require('openai')

require('dotenv').config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Optional: persistent assistant instructions (server-side context)
const INSTRUCTIONS_PATH = path.join(__dirname, 'instructions.md')
let SYSTEM_INSTRUCTIONS = ''
try {
  if (fs.existsSync(INSTRUCTIONS_PATH)) {
    SYSTEM_INSTRUCTIONS = fs.readFileSync(INSTRUCTIONS_PATH, 'utf8').trim()
  }
} catch (e) {
  console.warn('Could not load instructions.md:', e?.message || e)
}

app.post('/chat', async (req, res) => {
  const { prompt, history, context } = req.body
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required.' })
  }
  try {
    // Build messages array with optional server instructions and client context
    const base = []
    if (SYSTEM_INSTRUCTIONS) {
      base.push({ role: 'system', content: SYSTEM_INSTRUCTIONS })
    }
    if (context && String(context).trim()) {
      base.push({
        role: 'system',
        content: `Additional context:\n${String(context)}`,
      })
    }

    const prior = Array.isArray(history)
      ? history.filter((m) => m && m.content)
      : []
    const messages = [
      ...base,
      ...prior,
      { role: 'user', content: String(prompt) },
    ]

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 150,
    })
    const answer = response.choices[0].message.content
    res.json({ answer })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`OpenAI Chatbot server running on port ${PORT}`)
})
