# Startup Refugees Assistant

A full‑stack, text‑based AI assistant that helps users with career support, work rights, and services. It uses an OpenAI model on the backend and a React UI on the frontend, with optional language selection and server‑side guidance to keep responses on topic.

## Features

- Chatbot Q&A backed by OpenAI
- Server‑side “system” instructions for consistent tone and scope (`server/instructions.md`)
- Language selection in the client (English, Finnish, Swedish, Arabic) that the assistant respects
- Conversation history for multi‑turn context
- Simple CLI tester (`server/chat.js`) and browser console helpers
- Clean separation of client and server; the OpenAI API key remains on the server

## Project structure

```
startup_refugees_hackathon_group_1/
├─ client/                      # React + Vite app (UI)
│  ├─ src/
│  │  ├─ components/ChatWidget.jsx   # Chat UI with language selection and transcript
│  │  ├─ api/chat.js                 # Helper to call the server /chat endpoint
│  │  ├─ flows/                      # JSON flows (for future data‑driven UX)
│  │  └─ main.jsx, App.jsx
│  └─ package.json
├─ server/                      # Express API server
│  ├─ index.js                  # /chat endpoint → OpenAI
│  ├─ chat.js                   # CLI tester for the server
│  ├─ instructions.md           # Server‑side system guidance (edit this!)
│  └─ package.json
└─ README.md
```

## How it works

- Client sends a POST to the server `/chat` endpoint with:
  - `prompt`: the user’s message
  - `history` (optional): prior turns as `{ role, content }` for multi‑turn context
  - `context` (optional): extra guidance (e.g., “Please respond in Finnish.”)
- Server constructs messages for the OpenAI Chat Completions API in this order:
  1. System: contents of `server/instructions.md` (if any)
  2. System: client‑provided `context` (if present)
  3. Prior `history`
  4. Current user `prompt`
- The server calls OpenAI and returns `{ answer }` to the client.

## Prerequisites

- Node.js 18+ recommended
- An OpenAI API key with access to the selected model

## Setup

1. Server install and configure

```sh
cd server
npm install
# Create a .env file with your OpenAI key
# .env
# OPENAI_API_KEY=sk-...
```

2. Client install

```sh
cd ../client
npm install
# Optional: if your server runs on a non-default URL/port, create client/.env and set:
# VITE_SERVER_URL=http://localhost:3000
```

## Run locally

- Start the server (default port 3000):

```sh
cd server
npm run start
# or: npm run dev
```

- Start the client (Vite dev server, typically http://localhost:5173):

```sh
cd ../client
npm run dev
```

Open the client in your browser and use the chat widget in the bottom‑right corner.

## Testing options

- In‑browser console (client):
  - `await window.askAI("Hello!")`
  - `await window.askAIWithContext("Hi", "Please respond in Finnish.")`
- CLI tester (server):

```sh
cd server
node chat.js
# Type prompts and see responses
```

## API reference

- Endpoint: `POST /chat`
- Request body (JSON):

```json
{
  "prompt": "string (required)",
  "history": [{ "role": "user|assistant|system", "content": "..." }],
  "context": "string (optional)"
}
```

- Response (JSON):

```json
{ "answer": "string" }
```

- Error:

```json
{ "error": "message" }
```

## Configuration

- Model: by default the server uses `gpt-4o-mini` with the Chat Completions API.
- Server instructions: edit `server/instructions.md` to set assistant goals, tone, and domain guardrails.
- Client server URL: set `VITE_SERVER_URL` in `client/.env` when the API is not at `http://localhost:3000`.
- Language behavior: the chat widget lets users pick a language; the client passes a small instruction via the `context` field so the assistant replies in that language.

## Security notes

- Do not expose your OpenAI API key in the client. Keep it in `server/.env` only.
- Ensure CORS is scoped appropriately for production.

## Troubleshooting

- 400 invalid model ID
  - Ensure the server is using a valid model name. This project uses `gpt-4o-mini` by default.
- OpenAI SDK errors or “Configuration is not a constructor”
  - This codebase uses the latest v4+ SDK pattern: `const OpenAI = require('openai'); new OpenAI({ apiKey })`.
- No response / CORS error in the browser
  - Check the server is running on the expected port and that `VITE_SERVER_URL` matches.
- Empty or off‑topic answers
  - Refine `server/instructions.md` and/or include a short per‑request `context`.

## Roadmap / ideas

- Stream responses (SSE) for a typing effect
- Persist conversations (localStorage or backend)
- Admin endpoint to hot‑reload instruction/context files
- Data‑driven flows to help the model recommend coaches and resources

## License

TBD

## Acknowledgements

- Startup Refugees community and contributors
- OpenAI Node.js SDK
