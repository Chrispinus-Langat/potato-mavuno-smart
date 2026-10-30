import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import AppLayout, { PageHeader } from "@/components/AppLayout";

const diseases = [
  { name: "Late blight", swahili: "Mnyauko wa kuchelewa", type: "Fungal", color: "bg-[#e7f1e8] text-[#1d6847]", symptoms: "Dark, water-soaked patches on leaves; white mould underneath in humid weather; brown rot in tubers.", action: "Scout after rain, remove infected leaves, avoid overhead watering and use a registered fungicide." },
  { name: "Bacterial wilt", swahili: "Mnyauko wa bakteria", type: "Bacterial", color: "bg-[#fbede4] text-[#a35c34]", symptoms: "Sudden wilting of healthy-looking plants; brown ring inside the tuber with sticky ooze.", action: "Uproot and destroy infected plants, rotate with non-host crops and use clean seed." },
  { name: "Potato leafroll", swahili: "Virusi vya kukunja majani", type: "Viral", color: "bg-[#efebf8] text-[#7452a2]", symptoms: "Upward-rolling, stiff leaves; stunted plants; net-like browning in tubers.", action: "Plant certified seed, control aphids and remove infected plants early." },
  { name: "Early blight", swahili: "Ukungu wa mapema", type: "Fungal", color: "bg-[#e7f1e8] text-[#1d6847]", symptoms: "Brown spots with rings on older leaves; leaves yellow and drop.", action: "Rotate crops, keep plants well fed and remove infected debris." },
  { name: "Potato cyst nematode", swahili: "Nematodi wa viazi", type: "Pest", color: "bg-[#f6efd9] text-[#8f7042]", symptoms: "Patchy, stunted growth; yellowing; tiny cysts on roots.", action: "Rotate for at least 4 years and plant resistant varieties." },
  { name: "Common scab", swahili: "Upele wa kawaida", type: "Bacterial", color: "bg-[#fbede4] text-[#a35c34]", symptoms: "Rough, corky patches on tuber skin; yield is usually unaffected.", action: "Keep soil moist during tuber formation and avoid over-liming." },
];
const types = ["All", "Fungal", "Bacterial", "Viral", "Pest"];

export default function Diseases() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");
  const [openName, setOpenName] = useState("");
  const shown = diseases.filter((d) => (type === "All" || d.type === type) && `${d.name} ${d.swahili} ${d.symptoms}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <AppLayout>
      <PageHeader eyebrow="Stay informed" title="Disease library" subtitle="Recognise common potato problems and know what to do about them." />
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 rounded-2xl border border-[#e5e9e0] bg-[#fbfcf8] px-4 py-3 text-[#8d9b90]"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search diseases" placeholder="Search diseases or symptoms" className="w-full bg-transparent text-[13px] outline-none placeholder:text-[#a2aea4]" /></div>
        <div className="mt-4 flex flex-wrap gap-2">
          {types.map((t) => <button key={t} onClick={() => setType(t)} className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold ${type === t ? "bg-[#e6f1df] text-[#1d6847]" : "text-[#8a9a8e] hover:bg-[#edf2e9]"}`}>{t}</button>)}
        </div>
        <div className="mt-4 divide-y divide-[#edf0ea] overflow-hidden rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8]">
          {shown.length === 0 && <p className="px-5 py-10 text-center text-[13px] text-[#8a9a8e]">No match. Try a different word or clear the filter.</p>}
          {shown.map((d) => {
            const open = openName === d.name;
            return (
              <div key={d.name}>
                <button onClick={() => setOpenName(open ? "" : d.name)} aria-expanded={open} className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-[#f7faf4]">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${d.color}`}>{d.type}</span>
                  <span className="min-w-0 flex-1"><span className="block text-[13px] font-bold text-[#3a5143]">{d.name}</span><span className="block text-[11px] text-[#99a69d]">{d.swahili}</span></span>
                  <ChevronDown size={16} className={`text-[#aab4aa] transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div className="space-y-3 bg-[#f7f9f4] px-5 py-4 text-[12px] leading-relaxed text-[#4b6455]">
                    <p><span className="font-bold text-[#355141]">What you’ll see: </span>{d.symptoms}</p>
                    <p><span className="font-bold text-[#355141]">What to do: </span>{d.action}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}