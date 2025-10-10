// Simple client for the server /chat endpoint
const BASE_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000'

export async function askAI(prompt, history = [], context) {
  if (!prompt || !String(prompt).trim()) {
    throw new Error('Prompt is required')
  }
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, history, context }),
  })
  let data
  try {
    data = await res.json()
  } catch (e) {
    throw new Error(`Invalid JSON from server: ${e?.message || e}`)
  }
  if (!res.ok) {
    throw new Error(data?.error || `Request failed with ${res.status}`)
  }
  return data // { answer }
}
