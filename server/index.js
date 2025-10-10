const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const OpenAI = require('openai')

require('dotenv').config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

app.post('/chat', async (req, res) => {
  const { prompt, history } = req.body
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required.' })
  }
  try {
    // Normalize chat history and build messages
    const normalized = Array.isArray(history)
      ? history
          .filter((m) => m && m.content)
          .map((m) => ({ role: m.role || 'user', content: String(m.content) }))
      : []

    const messages = [...normalized, { role: 'user', content: String(prompt) }]

    // Use the latest Responses API (recommended in OpenAI v4+)
    const response = await client.responses.create({
      model: 'gpt-4o-mini',
      input: messages.map((m) => ({
        role: m.role,
        content: [{ type: 'input_text', text: m.content }],
      })),
      max_output_tokens: 300,
    })

    // Prefer the convenience field when available
    let answer =
      response && response.output_text ? String(response.output_text) : ''
    if (!answer) answer = 'Sorry, I could not generate a response.'

    res.json({ answer })
  } catch (error) {
    console.error(
      'OpenAI error:',
      error?.response?.data || error?.message || error
    )
    res.status(500).json({ error: error?.message || 'OpenAI request failed' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`OpenAI Chatbot server running on port ${PORT}`)
})
