import { Activity, Bot, CalendarClock, Calculator, Pill, Sparkles, Stethoscope } from "lucide-react";
import { today } from "../lib.js";

const CARDS = [["chat", "AI Chat", "Ask health questions", Bot], ["symptoms", "Symptoms", "General causes & warning signs", Stethoscope], ["medicine", "Medicines", "Info and precautions", Pill],
  ["bmi", "BMI", "Quick screening", Calculator], ["wellness", "Wellness", "Water and sleep", Activity], ["appointments", "Reminders", "Doctor visits", CalendarClock]];
const TIPS = ["Drink water regularly through the day.", "Aim for consistent sleep times.", "Move for at least a few minutes every hour."];

export default function Dashboard({ go }) {
  let activity = []; try { activity = JSON.parse(localStorage.getItem("mm_activity")) || []; } catch {}
  const hour = new Date().getHours(); const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-brand-500 to-teal2-500 p-6 text-white sm:p-8">
        <p className="text-sm opacity-90">{greet}, welcome to MediMind AI</p>
        <h1 className="mt-1 text-3xl font-bold">Health information you can understand.</h1>
        <p className="mt-2 max-w-xl text-sm opacity-90">Your AI assistant explains symptoms, medicines and wellness basics in plain language, and points you to a doctor when it matters.</p>
        <button onClick={() => go("chat")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"><Sparkles size={16} />Start a conversation</button>
      </section>
      <section><h2 className="mb-3 font-semibold">Health tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(([id, t, s, Icon]) => <button key={id} onClick={() => go(id)} className="card text-left transition hover:-translate-y-0.5"><span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-teal2-50 text-teal2-600"><Icon size={20} /></span><p className="font-semibold">{t}</p><p className="text-sm text-slate-500">{s}</p></button>)}
        </div></section>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="card"><h2 className="mb-2 font-semibold">Wellness tips</h2><ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">{TIPS.map((t) => <li key={t}>{t}</li>)}</ul></section>
        <section className="card"><h2 className="mb-2 font-semibold">Recent activity</h2>
          {activity.length === 0 ? <p className="text-sm text-slate-500">Nothing yet. Try a tool above.</p> :
            <ul className="space-y-1.5 text-sm text-slate-600">{activity.map((a, i) => <li key={i} className="flex justify-between gap-2"><span>{a.text}</span><span className="shrink-0 text-xs text-slate-400">{a.at.slice(0, 10) === today() ? new Date(a.at).toLocaleTimeString([], { timeStyle: "short" }) : a.at.slice(0, 10)}</span></li>)}</ul>}
        </section></div>
    </div>
  );
}
