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

// Load additional flow config to surface coach directory to the model
const FLOW_PATH = path.join(__dirname, 'startup_refugees_minimal_flow.json')
let COACHES_CONTEXT = ''
try {
  if (fs.existsSync(FLOW_PATH)) {
    const raw = fs.readFileSync(FLOW_PATH, 'utf8')
    const flow = JSON.parse(raw)
    const coachTopic = Array.isArray(flow?.topics)
      ? flow.topics.find((t) => t && t.id === 'coach')
      : null
    const listStep = Array.isArray(coachTopic?.steps)
      ? coachTopic.steps.find((s) => Array.isArray(s?.list) && s.list.length)
      : null
    const items = Array.isArray(listStep?.list) ? listStep.list : []

    // Parse entries like: "Name — email — Language1, Language2"
    const coaches = items
      .map((line) =>
        String(line)
          .split('—')
          .map((x) => x.trim())
      )
      .filter((parts) => parts.length >= 2)
      .map((parts) => ({
        name: parts[0],
        email: parts[1],
        languages: (parts[2] || '')
          .split(',')
          .map((l) => l.trim())
          .filter(Boolean),
      }))
      .filter((c) => c.name && c.email)

    if (coaches.length) {
      const lines = coaches.map(
        (c) =>
          `• ${c.name} <${c.email}> — Languages: ${
            c.languages.join(', ') || 'English'
          }`
      )
      COACHES_CONTEXT = [
        'Coach directory:',
        ...lines,
        '',
        'When the user asks for personalized help or a coach, recommend the best coach:',
        "- Prefer a coach who speaks the user's preferred language (if provided in system messages).",
        '- If multiple coaches match, pick one and mention the alternatives briefly.',
        '- Provide a short, friendly suggestion and include a mailto: link for the recommended coach.',
      ].join('\n')
    }
  }
} catch (e) {
  console.warn('Could not load minimal flow:', e?.message || e)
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

    if (COACHES_CONTEXT) {
      base.push({ role: 'system', content: COACHES_CONTEXT })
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
