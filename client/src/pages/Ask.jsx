import { useState } from "react";
import { Pill, Search, Stethoscope } from "lucide-react";
import { askAI, logActivity } from "../lib.js";
import { Note, Title, Typing } from "./Ui.jsx";

function AskPage({ mode, icon, title, sub, label, placeholder, wrap, note, activity }) {
  const [q, setQ] = useState(""); const [out, setOut] = useState(""); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    const v = q.trim();
    if (v.length < 3) return setError(`Please enter at least 3 characters.`);
    setError(""); setOut(""); setBusy(true);
    try { setOut(await askAI([{ role: "user", content: wrap(v) }], mode)); logActivity(activity); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return (
    <div>
      <Title icon={icon} title={title} sub={sub} />
      <form onSubmit={submit} className="card space-y-3">
        <label className="text-sm font-medium" htmlFor="q">{label}</label>
        <div className="flex gap-2"><input id="q" className="input" value={q} maxLength={300} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} />
          <button className="btn" disabled={busy}><Search size={16} />Search</button></div>
        {error && <p className="err">{error}</p>}
      </form>
      {busy && <div className="card mt-4"><Typing /></div>}
      {out && <div className="card mt-4 whitespace-pre-wrap text-sm leading-relaxed">{out}</div>}
      <Note>{note}</Note>
    </div>
  );
}
export const Symptoms = () => <AskPage mode="symptom" icon={Stethoscope} title="Symptom Information" sub="Learn about general causes and warning signs." label="Describe your symptoms" placeholder="e.g. headache and mild fever for two days" wrap={(v) => `My symptoms: ${v}`} activity="Looked up symptom information" note="This is not a diagnosis. If symptoms are severe, sudden or getting worse, seek medical care immediately." />;
export const Medicine = () => <AskPage mode="medicine" icon={Pill} title="Medicine Information" sub="General information and precautions only." label="Medicine name" placeholder="e.g. Paracetamol" wrap={(v) => `Medicine: ${v}`} activity="Searched medicine information" note="No dosage or prescription advice is given. Always ask a qualified doctor or pharmacist before taking any medicine." />;
