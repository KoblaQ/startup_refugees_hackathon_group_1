const readline = require('readline')
const axios = require('axios')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

const askPrompt = () => {
  rl.question('Enter your prompt: ', async (prompt) => {
    if (!prompt.trim()) {
      console.log('Prompt cannot be empty.')
      return askPrompt()
    }
    try {
      const res = await axios.post('http://localhost:3000/chat', { prompt })
      console.log('StartUp Refugees Support:', res.data.answer)
    } catch (err) {
      console.error('Error:', err.response?.data?.error || err.message)
    }
    askPrompt()
  })
}

askPrompt()
