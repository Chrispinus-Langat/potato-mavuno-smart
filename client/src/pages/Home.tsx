import { useLocation } from "wouter";
import { toast } from "sonner";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  CloudRain,
  CloudSun,
  Droplets,
  Leaf,
  Plus,
  ScanLine,
  Search,
  Sprout,
  SunMedium,
  UploadCloud,
  Wind,
} from "lucide-react";
import AppLayout from "@/components/AppLayout";

const forecast = [
  { day: "Today", temp: "22°", icon: CloudSun, rain: "35%" },
  { day: "Tue", temp: "20°", icon: CloudRain, rain: "70%" },
  { day: "Wed", temp: "23°", icon: SunMedium, rain: "15%" },
  { day: "Thu", temp: "21°", icon: CloudRain, rain: "55%" },
  { day: "Fri", temp: "24°", icon: SunMedium, rain: "10%" },
];

const diseases = [
  { name: "Late blight", swahili: "Mnyauko wa kuchelewa", color: "bg-[#e7f1e8] text-[#1d6847]", dot: "bg-[#4fa36d]" },
  { name: "Bacterial wilt", swahili: "Mnyauko wa bakteria", color: "bg-[#fbede4] text-[#a35c34]", dot: "bg-[#db8257]" },
  { name: "Potato leafroll", swahili: "Virusi vya kukunja majani", color: "bg-[#efebf8] text-[#7452a2]", dot: "bg-[#9a78cb]" },
];

const fields = [
  { field: "Kiamaina North", size: "1.2 acres", variety: "Shangi", date: "12 Aug 2026", score: "92", tag: "Excellent", color: "text-[#4a955f] bg-[#e5f1df]" },
  { field: "Kiamaina East", size: "0.8 acres", variety: "Tigoni", date: "18 Aug 2026", score: "84", tag: "Good", color: "text-[#bd713e] bg-[#fbeddf]" },
  { field: "Rware Valley", size: "2.1 acres", variety: "Shangi", date: "24 Aug 2026", score: "86", tag: "Good", color: "text-[#bd713e] bg-[#fbeddf]" },
];

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.17em] text-[#9ba79a]"><span className="h-1.5 w-1.5 rounded-full bg-[#73a95d]" /> Sunday, 06 September 2026</p>
          <h1 className="font-display text-[36px] font-semibold leading-[1.04] tracking-[-0.055em] text-[#193b2b] sm:text-[44px]">Good morning, Jane <span className="text-[#90a87b]">↗</span></h1>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#78897d]">Here’s what’s happening on your farm today. Your crops are looking <span className="font-bold text-[#3c754f]">healthy</span>.</p>
        </div>
        <button onClick={() => navigate("/farms")} className="flex w-fit items-center gap-2 rounded-xl bg-[#153d2c] px-4 py-3 text-[12px] font-bold text-white shadow-[0_9px_20px_rgba(21,61,44,0.16)] transition-all hover:bg-[#245d43] active:scale-[0.97]"><Plus size={16} /> Add a farm</button>
      </div>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(340px,0.85fr)]">
        <div className="relative overflow-hidden rounded-[24px] bg-[#dce9c8] p-6 shadow-[0_14px_34px_rgba(60,86,54,0.07)] sm:p-7">
          <div className="pointer-events-none absolute -right-5 -top-12 h-56 w-56 rounded-full border-[24px] border-[#cfe0b8] opacity-70" />
          <div className="pointer-events-none absolute -bottom-24 right-16 h-48 w-48 rounded-full border-[18px] border-[#d2e3bd] opacity-80" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[360px]">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#5f7d5c]"><CloudRain size={15} /> Field conditions</div>
              <h2 className="font-display text-[31px] font-semibold leading-[1.06] tracking-[-0.045em] text-[#1c4a35] sm:text-[36px]">Rain is on the way.</h2>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5a765a]">Good conditions for your potato crop, but watch out for late blight after the rain.</p>
              <button onClick={() => toast("Detailed weather advisory is coming in the next build.")} className="mt-6 flex items-center gap-2 text-[12px] font-extrabold text-[#296442]">View weather advisory <ArrowUpRight size={15} /></button>
            </div>
            <div className="flex items-end gap-5 lg:pr-3">
              <div><p className="font-display text-[64px] font-medium leading-none tracking-[-0.08em] text-[#204f39]">22°</p><p className="mt-2 text-[12px] font-semibold text-[#668065]">Feels like 21°</p></div>
              <div className="mb-1 h-16 w-px bg-[#b9cfa9]" />
              <div className="space-y-2 text-[11px] font-semibold text-[#668065]"><p className="flex items-center gap-2"><Droplets size={14} className="text-[#6e9d9e]" /> Humidity 71%</p><p className="flex items-center gap-2"><Wind size={14} className="text-[#819d75]" /> Wind 12 km/h</p></div>
            </div>
          </div>
          <div className="relative mt-8 grid grid-cols-5 divide-x divide-[#bfd3ad] border-t border-[#bfd3ad] pt-5">
            {forecast.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.day} className={`text-center ${index === 0 ? "text-[#245b3f]" : "text-[#668065]"}`}>
                  <p className="text-[10px] font-bold">{item.day}</p>
                  <Icon size={18} className="mx-auto my-2" />
                  <p className="font-display text-[18px] font-semibold">{item.temp}</p>
                  <p className="mt-1 text-[10px] font-bold opacity-75">{item.rain} rain</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[24px] bg-[#153d2c] p-6 text-white shadow-[0_14px_34px_rgba(21,61,44,0.13)] sm:p-7">
          <div className="absolute -right-12 -top-14 h-48 w-48 rounded-full border-[19px] border-[#2b6044] opacity-70" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d8ec75] text-[#234a35]"><ScanLine size={20} /></div><span className="rounded-full border border-[#52765b] bg-[#25543b] px-2.5 py-1 text-[9px] font-extrabold tracking-[0.13em] text-[#d8ec75]">AI POWERED</span></div>
            <div className="mt-10"><h2 className="font-display text-[28px] font-semibold leading-[1.08] tracking-[-0.045em]">Is something wrong<br className="hidden sm:block" /> with your crop?</h2><p className="mt-3 max-w-[290px] text-[12px] leading-relaxed text-[#b2cbb5]">Upload a photo of a leaf or tuber and get a quick health check.</p></div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button onClick={() => navigate("/diagnose")} className="flex items-center gap-2 rounded-xl bg-[#d8ec75] px-4 py-3 text-[12px] font-extrabold text-[#244c36] transition-all hover:bg-[#e5f691] active:scale-[0.97]"><UploadCloud size={16} /> Upload photo</button>
              <button onClick={() => navigate("/diagnose")} className="text-[11px] font-bold text-[#d2e2ca] underline decoration-[#587962] underline-offset-4">How it works</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-7 grid gap-5 md:grid-cols-3">
        <div className="rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] p-5 shadow-[0_8px_24px_rgba(45,72,49,0.035)]"><div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#99a69c]">Crop health</p><p className="mt-3 font-display text-[36px] font-semibold tracking-[-0.055em] text-[#204f39]">87<span className="text-[20px] text-[#94a399]">/100</span></p></div><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e4f1dc] text-[#4b9861]"><Leaf size={19} /></div></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#e7ece3]"><div className="h-full w-[87%] rounded-full bg-[#65a46a]" /></div><div className="mt-2 flex justify-between text-[10px] font-semibold text-[#849286]"><span>Across 3 fields</span><span className="text-[#4b9861]">+4 this week</span></div></div>
        <button onClick={() => navigate("/tasks")} className="rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] p-5 text-left shadow-[0_8px_24px_rgba(45,72,49,0.035)] transition-colors hover:bg-[#f7faf4]"><div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#99a69c]">Next task</p><p className="mt-3 font-display text-[25px] font-semibold tracking-[-0.04em] text-[#204f39]">Scout field B</p></div><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fbecdc] text-[#bf6d41]"><CalendarDays size={18} /></div></div><div className="mt-4 flex items-center gap-2 text-[11px] font-bold text-[#bf6d41]"><span className="h-1.5 w-1.5 rounded-full bg-[#d47e4f]" /> Today, 2:00 PM <span className="ml-auto font-semibold text-[#89968b]">30 min</span></div></button>
        <button onClick={() => navigate("/farms")} className="rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] p-5 text-left shadow-[0_8px_24px_rgba(45,72,49,0.035)] transition-colors hover:bg-[#f7faf4]"><div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#99a69c]">Active fields</p><p className="mt-3 font-display text-[36px] font-semibold tracking-[-0.055em] text-[#204f39]">3</p></div><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8e9f6] text-[#7771ac]"><Sprout size={19} /></div></div><div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-[#849286]"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#70a268] text-white"><Check size={11} /></span> All crops have a planting record</div></button>
      </section>

      <section className="mt-9 grid gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(350px,0.8fr)]">
        <div>
          <div className="mb-4 flex items-end justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9ba79a]">Your fields</p><h2 className="mt-1 font-display text-[25px] font-semibold tracking-[-0.04em] text-[#214633]">Crop health overview</h2></div><button onClick={() => navigate("/farms")} className="flex items-center gap-1 text-[11px] font-bold text-[#387452]">View all fields <ChevronRight size={15} /></button></div>
          <div className="overflow-hidden rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] shadow-[0_8px_24px_rgba(45,72,49,0.035)]">
            <div className="hidden grid-cols-[1.5fr_1fr_0.8fr_0.7fr] gap-3 border-b border-[#e9ede6] bg-[#f7f9f4] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#a0aca1] sm:grid"><span>Field name</span><span>Variety</span><span>Planting date</span><span>Status</span></div>
            <div className="divide-y divide-[#edf0ea]">
              {fields.map((row) => (
                <button key={row.field} onClick={() => navigate("/farms")} className="grid w-full grid-cols-1 gap-3 px-5 py-4 text-left transition-colors hover:bg-[#f7faf4] sm:grid-cols-[1.5fr_1fr_0.8fr_0.7fr] sm:items-center">
                  <div><p className="text-[13px] font-bold text-[#355141]">{row.field}</p><p className="mt-1 text-[10px] font-medium text-[#9aa69c]">{row.size}</p></div>
                  <p className="hidden text-[12px] font-semibold text-[#63776a] sm:block">{row.variety}</p>
                  <p className="hidden text-[11px] font-medium text-[#829086] sm:block">{row.date}</p>
                  <div className="flex items-center justify-between sm:block"><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${row.color}`}>{row.score} · {row.tag}</span><ChevronRight size={15} className="text-[#a4b0a5] sm:hidden" /></div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9ba79a]">Stay informed</p><h2 className="mt-1 font-display text-[25px] font-semibold tracking-[-0.04em] text-[#214633]">Disease library</h2></div><button onClick={() => navigate("/diseases")} className="flex items-center gap-1 text-[11px] font-bold text-[#387452]">Explore library <ChevronRight size={15} /></button></div>
          <div className="overflow-hidden rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] shadow-[0_8px_24px_rgba(45,72,49,0.035)]">
            <div className="border-b border-[#edf0ea] px-5 py-4"><button onClick={() => navigate("/diseases")} className="flex w-full items-center gap-2 rounded-xl bg-[#f3f6ef] px-3 py-2.5 text-left text-[12px] text-[#a2aea4]"><Search size={15} className="text-[#8d9b90]" /> Search diseases or symptoms</button></div>
            <div className="divide-y divide-[#edf0ea]">
              {diseases.map((disease) => (
                <button key={disease.name} onClick={() => navigate("/diseases")} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-[#f7faf4]">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${disease.color}`}><span className={`h-2.5 w-2.5 rounded-full ${disease.dot}`} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-[12px] font-bold text-[#3a5143]">{disease.name}</span><span className="mt-0.5 block truncate text-[10px] font-medium text-[#99a69d]">{disease.swahili}</span></span>
                  <ChevronRight size={15} className="text-[#aab4aa]" />
                </button>
              ))}
            </div>
            <button onClick={() => navigate("/diseases")} className="flex w-full items-center justify-center gap-2 border-t border-[#edf0ea] px-5 py-3.5 text-[11px] font-bold text-[#387452]">View all diseases <ArrowUpRight size={14} /></button>
          </div>
        </div>
      </section>

      <section className="mt-9 overflow-hidden rounded-[23px] bg-[#f2e5d9] shadow-[0_10px_26px_rgba(123,83,48,0.06)]">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[205px] overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-[#f2e5d9] via-[#f2e5d9]/90 to-[#f2e5d9]/10" />
            <div className="absolute inset-y-0 right-0 hidden w-[55%] bg-cover bg-center opacity-90 mix-blend-multiply sm:block" style={{ backgroundImage: "url('/potato-field.jpg')" }} />
            <div className="relative max-w-[420px] lg:max-w-[350px]">
              <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#a3653e]"><BookOpen size={14} /> Mavuno field note · 01</div>
              <h2 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.04em] text-[#6d3f27]">Keep an eye on lower leaves this week.</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-[#956a51]">Wet weather can create the right conditions for late blight. Scout early and avoid watering leaves.</p>
              <button onClick={() => navigate("/diseases")} className="mt-5 flex items-center gap-1 text-[11px] font-extrabold text-[#a35c34]">Read about late blight <ArrowUpRight size={14} /></button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 bg-[#e9d5c5] p-6 sm:p-8">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#a3755e]">Quick action</p><h3 className="mt-2 font-display text-[22px] font-semibold tracking-[-0.035em] text-[#74452e]">Log a field visit</h3><p className="mt-1 text-[11px] text-[#a47760]">Record what you see while scouting.</p></div>
            <button onClick={() => navigate("/tasks")} aria-label="Log a field visit" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#a96540] text-white shadow-[0_8px_16px_rgba(130,79,44,0.2)] transition-all hover:bg-[#8d5132] active:scale-[0.96]"><Plus size={19} /></button>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}