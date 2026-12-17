import { useEffect, useRef, useState } from "react";
import { Bot, Send, Trash2, User } from "lucide-react";
import { askAI, logActivity } from "../lib.js";
import { Title, Typing } from "./Ui.jsx";

const SUGGEST = ["How much water should an adult drink daily?", "What is blood pressure?", "Tips for better sleep", "What does HbA1c mean?"];

export default function Chat() {
  const [msgs, setMsgs] = useState([]); // kept in memory only, never stored
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef(null);
  useEffect(() => {
  end.current?.scrollIntoView({ behavior: "smooth" });
}, [msgs, busy]);

  async function send(q = text) {
    q = q.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: "user", content: q }];
    setMsgs(next); setText(""); setError(""); setBusy(true);
    try { const reply = await askAI(next); setMsgs([...next, { role: "assistant", content: reply }]); logActivity("Asked the AI chatbot a question"); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return (
    <div>
      <Title icon={Bot} title="AI Health Chat" sub="Ask general health questions in plain language." />
      <div className="card flex h-[65vh] flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto pr-1">
          {msgs.length === 0 && (
            <div className="grid h-full place-content-center gap-3 text-center">
              <p className="text-sm text-slate-500">Try a question:</p>
              <div className="flex flex-wrap justify-center gap-2">{SUGGEST.map((s) => <button key={s} className="btn-ghost" onClick={() => send(s)}>{s}</button>)}</div>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-white ${m.role === "user" ? "bg-brand-500" : "bg-teal2-500"}`}>{m.role === "user" ? <User size={16} /> : <Bot size={16} />}</span>
              <p className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "bg-brand-500 text-white" : "bg-slate-50"}`}>{m.content}</p>
            </div>
          ))}
          {busy && <div className="flex gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-full bg-teal2-500 text-white"><Bot size={16} /></span><div className="rounded-2xl bg-slate-50 px-4 py-2.5"><Typing /></div></div>}
          <div ref={end} />
        </div>
        {error && <p className="err mt-3">{error}</p>}
        <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input className="input" value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} placeholder="Type your health question…" aria-label="Message" />
          <button className="btn" disabled={busy || !text.trim()} aria-label="Send"><Send size={16} /></button>
          <button type="button" className="btn-ghost" onClick={() => { setMsgs([]); setError(""); }} disabled={!msgs.length} aria-label="Clear chat"><Trash2 size={16} /></button>
        </form>
      </div>
      <p className="mt-3 text-xs text-slate-500">Chats are not saved and disappear when you refresh. Avoid sharing personal details.</p>
    </div>
  );
}
