import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { askAI as askAIRequest } from './api/chat.js'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

const theme = createTheme({
  palette: {
    primary: { main: '#E9A48A' },
    secondary: { main: '#0EA5E9' },
  },
  shape: { borderRadius: 12 },
  typography: {
    button: { fontWeight: 700, letterSpacing: '.3px' },
    fontFamily: `Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial`,
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
)

// Expose a simple console helper for quick testing:
//   await window.askAI("Hello!")
// Returns: { answer: string }
window.askAI = async (prompt) => {
  try {
    const res = await askAIRequest(prompt)
    console.info('AI:', res.answer)
    return res
  } catch (err) {
    console.error('askAI error:', err?.message || err)
    throw err
  }
}

// Pass optional context too:
//   await window.askAIWithContext("question", "FAQ: ...\nQ: ... A: ...")
window.askAIWithContext = async (prompt, context) => {
  try {
    const res = await askAIRequest(prompt, [], context)
    console.info('AI:', res.answer)
    return res
  } catch (err) {
    console.error('askAIWithContext error:', err?.message || err)
    throw err
  }
}
