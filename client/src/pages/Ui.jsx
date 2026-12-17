export const Title = ({ icon: Icon, title, sub }) => (
  <div className="mb-6 flex items-start gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon size={22} /></span>
    <div><h1 className="text-2xl font-bold">{title}</h1><p className="text-sm text-slate-500">{sub}</p></div></div>
);
export const Note = ({ children }) => <p className="mt-4 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">{children}</p>;
export const Typing = () => <span className="flex gap-1 py-1">{[0, 1, 2].map((i) => <i key={i} className="dot h-2 w-2 rounded-full bg-teal2-500" style={{ animationDelay: `${i * 0.2}s` }} />)}</span>;
