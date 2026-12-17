import { useState } from "react";
import { Activity, CalendarClock, Calculator, Droplets, Info, Moon, Plus, Trash2 } from "lucide-react";
import { logActivity, today, useStored } from "../lib.js";
import { Note, Title } from "./Ui.jsx";

export function BMI() {
  const [f, setF] = useState({ age: "", h: "", w: "" }); const [res, setRes] = useState(null); const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  function calc(e) {
    e.preventDefault(); setRes(null);
    const age = +f.age, h = +f.h, w = +f.w;
    if (!age || age < 2 || age > 120) return setErr("Enter an age between 2 and 120.");
    if (!h || h < 50 || h > 250) return setErr("Enter height in cm (50–250).");
    if (!w || w < 10 || w > 400) return setErr("Enter weight in kg (10–400).");
    setErr(""); const bmi = w / (h / 100) ** 2;
    const cat = bmi < 18.5 ? "Below the typical adult range" : bmi < 25 ? "Within the typical adult range" : bmi < 30 ? "Above the typical adult range" : "Well above the typical adult range";
    setRes({ bmi: bmi.toFixed(1), cat: age >= 18 ? cat : null }); logActivity("Calculated BMI");
  }
  return (
    <div><Title icon={Calculator} title="BMI Calculator" sub="A quick screening number, not a health verdict." />
      <form onSubmit={calc} className="card grid gap-3 sm:grid-cols-3">
        {[["age", "Age (years)"], ["h", "Height (cm)"], ["w", "Weight (kg)"]].map(([k, l]) => <label key={k} className="text-sm font-medium">{l}<input className="input mt-1" type="number" step="any" value={f[k]} onChange={set(k)} /></label>)}
        {err && <p className="err sm:col-span-3">{err}</p>}<button className="btn sm:col-span-3">Calculate BMI</button>
      </form>
      {res && <div className="card mt-4 text-center"><p className="text-5xl font-bold text-brand-600">{res.bmi}</p>
        <p className="mt-2 text-sm">{res.cat ?? "Adult BMI categories do not apply under 18. Children and teens are assessed with age and sex growth charts; ask a doctor."}</p></div>}
      <Note>BMI is only a screening measurement. It ignores muscle, bone and body shape. Discuss results with a healthcare professional.</Note>
    </div>
  );
}

function Meter({ value, goal, color, unit }) {
  const pct = Math.min(100, Math.round((value / goal) * 100));
  return <div><div className="mb-1 flex justify-between text-sm"><span>{value} / {goal} {unit}</span><span className="font-semibold">{pct}%</span></div>
    <div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} /></div></div>;
}
const TIPS = ["Take a short walk after meals.", "Keep a regular sleep and wake time.", "Add one extra vegetable to a meal today.", "Stretch for five minutes every few hours.", "Take a screen break every 20 minutes."];

export function Wellness() {
  const [d, setD] = useStored("mm_wellness", { date: today(), water: 0, sleep: 0 });
  const day = d.date === today() ? d : { date: today(), water: 0, sleep: 0 };
  const upd = (p) => setD({ ...day, ...p });
  const tip = TIPS[new Date().getDate() % TIPS.length];
  return (
    <div><Title icon={Activity} title="Wellness Tracker" sub="Track today's water and sleep. Resets daily." />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card space-y-3"><h2 className="flex items-center gap-2 font-semibold"><Droplets size={18} className="text-brand-500" />Water (glasses)</h2>
          <Meter value={day.water} goal={8} color="bg-brand-500" unit="glasses" />
          <div className="flex gap-2"><button className="btn" onClick={() => upd({ water: day.water + 1 })}><Plus size={16} />Add glass</button><button className="btn-ghost" onClick={() => upd({ water: Math.max(0, day.water - 1) })}>Undo</button></div></div>
        <div className="card space-y-3"><h2 className="flex items-center gap-2 font-semibold"><Moon size={18} className="text-teal2-500" />Sleep (hours)</h2>
          <Meter value={day.sleep} goal={8} color="bg-teal2-500" unit="hrs" />
          <input type="number" min="0" max="24" step="0.5" className="input" placeholder="Hours slept last night" value={day.sleep || ""} onChange={(e) => upd({ sleep: Math.min(24, Math.max(0, +e.target.value || 0)) })} /></div>
      </div>
      <div className="card mt-4 bg-teal2-50"><p className="text-sm"><b>Today's tip:</b> {tip}</p></div>
      <Note>Targets of 8 glasses and 8 hours are common guides. Needs vary by person.</Note>
    </div>
  );
}

export function Appointments() {
  const [list, setList] = useStored("mm_appts", []); const [f, setF] = useState({ doctor: "", date: "", time: "" }); const [err, setErr] = useState("");
  function add(e) {
    e.preventDefault();
    if (f.doctor.trim().length < 2) return setErr("Enter the doctor's name.");
    if (!f.date || !f.time) return setErr("Choose a date and time.");
    if (new Date(`${f.date}T${f.time}`) < new Date()) return setErr("Choose a date and time in the future.");
    setErr(""); setList([...list, { id: Date.now(), ...f, doctor: f.doctor.trim() }]); setF({ doctor: "", date: "", time: "" }); logActivity("Added an appointment reminder");
  }
  const upcoming = list.filter((a) => new Date(`${a.date}T${a.time}`) >= new Date()).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  return (
    <div><Title icon={CalendarClock} title="Appointment Reminders" sub="Keep track of upcoming doctor visits." />
      <form onSubmit={add} className="card grid gap-3 sm:grid-cols-3">
        <input className="input" placeholder="Doctor name" value={f.doctor} onChange={(e) => setF({ ...f, doctor: e.target.value })} aria-label="Doctor name" />
        <input className="input" type="date" min={today()} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} aria-label="Date" />
        <input className="input" type="time" value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} aria-label="Time" />
        {err && <p className="err sm:col-span-3">{err}</p>}<button className="btn sm:col-span-3"><Plus size={16} />Add appointment</button>
      </form>
      <div className="mt-4 space-y-3">
        {upcoming.length === 0 && <p className="card text-center text-sm text-slate-500">No upcoming appointments. Add one above.</p>}
        {upcoming.map((a) => <div key={a.id} className="card flex items-center justify-between"><div><p className="font-semibold">Dr. {a.doctor.replace(/^dr\.?\s*/i, "")}</p><p className="text-sm text-slate-500">{new Date(`${a.date}T${a.time}`).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</p></div>
          <button className="btn-ghost" aria-label="Delete appointment" onClick={() => setList(list.filter((x) => x.id !== a.id))}><Trash2 size={16} /></button></div>)}
      </div>
      <Note>Reminders are stored only in this browser. They do not send notifications.</Note>
    </div>
  );
}

export function About() {
  return (
    <div><Title icon={Info} title="About & Disclaimer" sub="What MediMind AI is, and what it is not." />
      <div className="card space-y-3 text-sm leading-relaxed">
        <p>MediMind AI is a student project that explains general health information in simple language using Google Gemini.</p>
        <p><b>It is not a medical diagnosis tool.</b> It cannot examine you, prescribe medicine or replace a doctor. AI can make mistakes, so verify important information with a professional.</p>
        <p>Chats are not stored. Wellness data and appointments stay in your own browser.</p>
      </div>
      <div className="card mt-4 border-red-100 bg-red-50"><h2 className="font-semibold text-red-700">In an emergency</h2>
        <p className="mt-1 text-sm text-red-700">Call your local emergency number right away for chest pain, trouble breathing, signs of stroke (face drooping, weak arm, slurred speech), severe bleeding, loss of consciousness, severe allergic reaction or thoughts of harming yourself.</p></div>
    </div>
  );
}
