import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { GoogleGenAI } from "@google/genai";

const { GEMINI_API_KEY, GEMINI_MODEL = "gemini-2.5-flash", PORT = 5000, CLIENT_ORIGIN = "http://localhost:5173" } = process.env;
const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

const SYSTEM = `You are MediMind AI, a responsible healthcare information assistant.
- Explain general health information in simple, calm, respectful language.
- Give educational wellness information and explain medical terms.
- Encourage professional medical consultation when appropriate.
Safety rules: never claim to diagnose; never prescribe medicines; never advise changing prescribed treatment; never invent medical facts (say you are unsure instead); give no personalized medicine dosages; never claim to replace a doctor; for emergency symptoms (chest pain, trouble breathing, stroke signs, severe bleeding, suicidal thoughts, etc.) tell the user to contact local emergency services immediately; do not ask for unnecessary personal information.
Format: plain text, short paragraphs, simple "- " bullets. No markdown symbols like ** or #.`;

const MODES = {
  chat: "",
  symptom: "The user lists general symptoms. Reply with these sections: Possible general causes (not a diagnosis), Warning signs that need urgent care, Which kind of doctor to consult, Self-care basics. State clearly this is not a diagnosis.",
  medicine: "The user names a medicine. Reply with: What it is generally used for, Common precautions, Common side effects, Who should ask a doctor first, and a reminder to consult a doctor or pharmacist. Give NO dosage amounts or personal recommendations. If the name is unknown, say so.",
};

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN.split(","), methods: ["POST", "GET"] }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, message: { error: "Too many requests. Please wait a minute and try again." } }));

app.get("/api/health", (_, res) => res.json({ ok: true, aiConfigured: !!ai }));

app.post("/api/chat", async (req, res) => {
  const { messages, mode = "chat" } = req.body || {};
  const valid = Array.isArray(messages) && messages.length > 0 && messages.length <= 30 &&
    messages.every((m) => ["user", "assistant"].includes(m?.role) && typeof m.content === "string" && m.content.trim() && m.content.length <= 2000) &&
    messages[messages.length - 1].role === "user" && mode in MODES;
  if (!valid) return res.status(400).json({ error: "Invalid message. Keep messages under 2000 characters." });
  if (!ai) return res.status(503).json({ error: "AI is not configured. Add GEMINI_API_KEY to server/.env and restart the server." });
  try {
    const contents = messages.map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.content }] }));
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL, contents,
      config: { systemInstruction: `${SYSTEM}\n${MODES[mode]}`, temperature: 0.4, maxOutputTokens: 1024 },
    });
    const reply = response.text;
    if (!reply) return res.status(502).json({ error: "The AI returned no answer. Try rephrasing your question." });
    res.json({ reply });
  } catch (err) {
    console.error("Gemini error:", err?.status, err?.message);
    if (err?.status === 429) return res.status(429).json({ error: "The AI is busy (rate limit reached). Try again shortly." });
    if (err?.status === 400 || err?.status === 403) return res.status(502).json({ error: "The Gemini API key or model name looks invalid. Check server/.env." });
    res.status(500).json({ error: "Something went wrong while contacting the AI. Please try again." });
  }
});

app.listen(PORT, () => console.log(`MediMind API on http://localhost:${PORT} (AI ${ai ? "ready" : "NOT configured"})`));
