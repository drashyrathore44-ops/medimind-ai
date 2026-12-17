# MediMind AI

React + Vite + Tailwind frontend, Express backend, Google Gemini (official `@google/genai` SDK). The API key stays on the server.

## Setup
1. Get a free key at https://aistudio.google.com/apikey
2. Backend:
   ```
   cd server && npm install
   cp .env.example .env     # then paste your key into GEMINI_API_KEY
   npm run dev
   ```
3. Frontend (new terminal):
   ```
   cd client && npm install && npm run dev
   ```
4. Open http://localhost:5173

Without a key, the app runs but AI features show "AI is not configured". Change `GEMINI_MODEL` in `.env` if your key lacks access to the default model. For deployment, set `CLIENT_ORIGIN` to your site URL.

## Structure
- `server/index.js`: POST /api/chat (validation, rate limit 20/min, CORS, Gemini call, safe errors)
- `client/src/pages`: Dashboard, Chat, Ask (symptoms, medicine), Tools (BMI, wellness, appointments, about)
- Chats are never stored. Wellness, appointments and activity use browser localStorage.
