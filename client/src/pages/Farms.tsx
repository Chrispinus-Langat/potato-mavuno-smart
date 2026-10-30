import { useState } from "react";
import { toast } from "sonner";
import { MapPin, Plus, Sprout, X } from "lucide-react";
import AppLayout, { PageHeader } from "@/components/AppLayout";

type Farm = { id: number; name: string; size: string; variety: string; date: string; score: number };

const initial: Farm[] = [
  { id: 1, name: "Kiamaina North", size: "1.2", variety: "Shangi", date: "2026-08-12", score: 92 },
  { id: 2, name: "Kiamaina East", size: "0.8", variety: "Tigoni", date: "2026-08-18", score: 84 },
  { id: 3, name: "Rware Valley", size: "2.1", variety: "Shangi", date: "2026-08-24", score: 86 },
];

const varieties = ["Shangi", "Tigoni", "Dutch Robjin", "Asante", "Kenya Mpya"];
const field = "w-full rounded-xl border border-[#e0e6dd] bg-white px-3 py-2.5 text-[13px] outline-none focus:border-[#65a46a]";

export default function Farms() {
  const [farms, setFarms] = useState<Farm[]>(initial);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", size: "", variety: "Shangi", date: "" });

  const save = () => {
    if (!form.name.trim() || !form.size || !form.date) return toast("Add a name, size and planting date.");
    setFarms([...farms, { id: Date.now(), ...form, name: form.name.trim(), score: 80 }]);
    setForm({ name: "", size: "", variety: "Shangi", date: "" });
    setOpen(false);
    toast("Farm added.");
  };

  return (
    <AppLayout>
      <PageHeader
        eyebrow={`${farms.length} fields`}
        title="My farms"
        subtitle="Keep track of every field, its potato variety and when it was planted."
        action={<button onClick={() => setOpen(true)} className="flex w-fit items-center gap-2 rounded-xl bg-[#153d2c] px-4 py-3 text-[12px] font-bold text-white hover:bg-[#245d43] active:scale-[0.97]"><Plus size={16} /> Add a farm</button>}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {farms.map((f) => (
          <div key={f.id} className="rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] p-5">
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8e9f6] text-[#7771ac]"><Sprout size={19} /></div>
              <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${f.score >= 90 ? "bg-[#e5f1df] text-[#4a955f]" : "bg-[#fbeddf] text-[#bd713e]"}`}>{f.score} · {f.score >= 90 ? "Excellent" : "Good"}</span>
            </div>
            <h3 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.04em] text-[#204f39]">{f.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#99a69c]"><MapPin size={12} /> Nyeri, Kenya</p>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
              {[["Size", `${f.size} acres`], ["Variety", f.variety], ["Planted", new Date(f.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-[#f3f6ef] px-3 py-2"><dt className="text-[10px] text-[#99a69c]">{k}</dt><dd className="mt-0.5 font-bold text-[#3a5143]">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#e7ece3]"><div className="h-full rounded-full bg-[#65a46a]" style={{ width: `${f.score}%` }} /></div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button className="absolute inset-0 bg-[#153d2c]/30 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="Close" />
          <div className="relative w-full max-w-md rounded-[22px] bg-[#fbfcf8] p-6 shadow-2xl">
            <div className="flex items-center justify-between"><h2 className="font-display text-[24px] font-semibold tracking-[-0.04em] text-[#214633]">Add a farm</h2><button onClick={() => setOpen(false)} className="rounded-xl p-2 text-[#7d8e81]"><X size={18} /></button></div>
            <div className="mt-5 space-y-3">
              <input className={field} placeholder="Field name, e.g. Kiamaina South" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input className={field} type="number" min="0" step="0.1" placeholder="Size (acres)" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} />
                <select className={field} value={form.variety} onChange={(e) => setForm({ ...form, variety: e.target.value })}>{varieties.map((v) => <option key={v}>{v}</option>)}</select>
              </div>
              <input className={field} type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <button onClick={save} className="mt-5 w-full rounded-xl bg-[#153d2c] px-4 py-3 text-[12px] font-bold text-white hover:bg-[#245d43]">Save farm</button>
          </div>
        </div>
      )}
    </AppLayout>
  );
}