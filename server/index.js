const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const OpenAI = require('openai')

require('dotenv').config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

app.post('/chat', async (req, res) => {
  const { prompt, history } = req.body
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required.' })
  }
  try {
    // Build messages array for chat history
    const messages = (history || []).concat({ role: 'user', content: prompt })
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages.map((msg, i) => ({
        role: msg.role || (i % 2 === 0 ? 'user' : 'assistant'),
        content: msg.content,
      })),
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
