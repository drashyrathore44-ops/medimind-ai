import { useState } from "react";
import { Activity, Bot, CalendarClock, Calculator, HeartPulse, Home, Info, Menu, Pill, Stethoscope, X } from "lucide-react";
import Dashboard from "./pages/Dashboard.jsx";
import Chat from "./pages/Chat.jsx";
import { Symptoms, Medicine } from "./pages/Ask.jsx";
import { BMI, Wellness, Appointments, About } from "./pages/Tools.jsx";

const NAV = [
  ["dashboard", "Dashboard", Home], ["chat", "AI Chat", Bot], ["symptoms", "Symptoms", Stethoscope], ["medicine", "Medicines", Pill],
  ["bmi", "BMI Calculator", Calculator], ["wellness", "Wellness", Activity], ["appointments", "Appointments", CalendarClock], ["about", "About", Info],
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [open, setOpen] = useState(false);
  const go = (p) => { setPage(p); setOpen(false); window.scrollTo(0, 0); };
  const View = { dashboard: <Dashboard go={go} />, chat: <Chat />, symptoms: <Symptoms />, medicine: <Medicine />, bmi: <BMI />, wellness: <Wellness />, appointments: <Appointments />, about: <About /> }[page];
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-teal2-50/60">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <Brand />
        <button className="btn-ghost" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      </header>
      <aside className={`fixed inset-y-0 left-0 z-10 w-64 border-r border-slate-100 bg-white p-4 pt-20 transition-transform lg:translate-x-0 lg:pt-6 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-6 hidden lg:block"><Brand /></div>
        <nav className="space-y-1">
          {NAV.map(([id, label, Icon]) => (
            <button key={id} onClick={() => go(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${page === id ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-50"}`}>
              <Icon size={18} />{label}
            </button>
          ))}
        </nav>
        <p className="absolute inset-x-4 bottom-4 rounded-xl bg-teal2-50 p-3 text-xs text-teal2-600">Information only. Not a medical diagnosis. In an emergency, call your local emergency number.</p>
      </aside>
      <main className="px-4 py-6 lg:ml-64 lg:px-10 lg:py-8"><div className="mx-auto max-w-4xl">{View}</div></main>
    </div>
  );
}
const Brand = () => (
  <div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-teal2-500 text-white"><HeartPulse size={20} /></span><span className="text-lg font-bold">MediMind <span className="text-teal2-600">AI</span></span></div>
);
