require('dotenv').config()
const OpenAI = require('openai')
const apiKey = process.env.OPENAI_API_KEY
const openai = new OpenAI({ apiKey })
const prompts = require('./prompts')

// const history = [
//   {
//     role: 'user',
//     content: `Hello I would like to speak in ${prompts.languageSelection}. I need ${prompts.supportNeeded}.`,
//   },
//   {
//     role: 'assistant',
//     content:
//       'I am an AI representing StartUp Refugees. How can I help you today?',
//   },
//   { role: 'user', content: 'Can you tell me a joke?' },
// ]

const chatbot = async () => {
  if (!apiKey) {
    console.error('Missing OPENAI_API_KEY in environment')
    process.exit(1)
  }

  try {
    const response = await openai.responses.create({
      model: 'gpt-4o-mini',
      // reasoning: { effort: 'low' },
      instructions: `You are a friendly chatbot that helps refugees find jobs and learn languages. You will use the context of frequently answered questions from ${prompts.frequentlyAnsweredQuestions} to help answer user questions. Keep your answers concise and clear and use ${prompts.languageSelection}. Put me in touch with the best person if I still need help from ${prompts.listOfCoaches}`,
      input: `${prompts.prompt2}`,
      max_output_tokens: 60,
    })
    console.log(response.output_text)
  } catch (err) {
    console.error('OpenAI error:', err?.response?.data || err?.message || err)
    process.exitCode = 1
  }
}

chatbot()
module.exports = { chatbot }
