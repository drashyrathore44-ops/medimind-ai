import { useEffect, useState } from "react";
export async function askAI(messages, mode = "chat") {
  let res;

  try {
    res = await fetch("https://medimind-ai-p5us.onrender.com/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, mode })
    });
  } catch {
    throw new Error("Cannot reach the server. Please try again.");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.error || "Request failed.");

  return data.reply;
}
export function useStored(key, initial) {
  const [v, setV] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV];
}
export const today = () => new Date().toISOString().slice(0, 10);
export function logActivity(text) {
  try { const a = JSON.parse(localStorage.getItem("mm_activity")) || []; localStorage.setItem("mm_activity", JSON.stringify([{ text, at: new Date().toISOString() }, ...a].slice(0, 6))); } catch {}
}
