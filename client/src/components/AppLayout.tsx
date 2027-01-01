import { useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import {
  ArrowUpRight, Bell, BookOpen, ChevronDown, Globe2, LayoutDashboard, Leaf,
  ListTodo, MapPin, Menu, ScanLine, ShieldCheck, Sprout, Users, X,
} from "lucide-react";

export const navItems = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Diagnose crop", href: "/diagnose", icon: ScanLine, badge: "AI" },
  { label: "My farms", href: "/farms", icon: Sprout },
  { label: "Tasks", href: "/tasks", icon: ListTodo, count: 3 },
  { label: "Disease library", href: "/diseases", icon: BookOpen },
  { label: "Community", href: "/community", icon: Users, count: 12 },
];

export function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow: string; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.17em] text-[#9ba79a]">{eyebrow}</p>
        <h1 className="font-display text-[36px] font-semibold leading-[1.04] tracking-[-0.055em] text-[#193b2b] sm:text-[44px]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#78897d]">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const isActive = (href: string) => (href === "/" ? location === "/" : location.startsWith(href));

  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <nav className="mt-3 space-y-1.5">
      {navItems.map((item) => {
        const Icon = item.icon;
        const selected = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClick}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold transition-all duration-200 active:scale-[0.98] ${selected ? "bg-[#e6f1df] text-[#1d6847] shadow-[inset_3px_0_0_#397654]" : "text-[#708076] hover:bg-[#f0f4ed] hover:text-[#1d6847]"}`}
          >
            <Icon size={17} strokeWidth={selected ? 2.3 : 1.9} />
            <span className="flex-1">{item.label}</span>
            {item.badge && <span className="rounded-md bg-[#d8ec75] px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-[#395526]">{item.badge}</span>}
            {item.count && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e3a36f] px-1.5 text-[10px] font-bold text-white">{item.count}</span>}
          </Link>
        );
      })}
    </nav>
  );

  const Logo = () => (
    <div className="flex items-center gap-3 px-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#153d2c] text-[#dff38c] shadow-[0_6px_18px_rgba(21,61,44,0.18)]"><Leaf size={21} strokeWidth={2.4} /></div>
      <div>
        <p className="font-display text-[19px] font-semibold leading-none tracking-[-0.04em] text-[#153d2c]">Mavuno</p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8a9a8e]">Potato care</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f6f0] text-[#1b2d24]">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-[246px] shrink-0 flex-col border-r border-[#e1e6dc] bg-[#fbfcf8] px-5 py-6 lg:flex">
          <Logo />
          <div className="mt-12 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a0aca1]">Workspace</div>
          <NavLinks />
          <div className="mt-auto rounded-2xl bg-[#153d2c] p-4 text-white shadow-[0_14px_28px_rgba(21,61,44,0.15)]">
            <div className="flex items-start justify-between">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#d8ec75] text-[#193c2d]"><ShieldCheck size={16} /></div>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold tracking-[0.12em] text-[#dbeab6]">PROTOTYPE</span>
            </div>
            <p className="mt-3 font-display text-[17px] font-medium leading-tight">Grow with confidence.</p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#b5cab9]">Simple crop intelligence for every growing season.</p>
            <button onClick={() => toast("Advisor chat will be connected in the next build.")} className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#d8ec75]">Talk to an advisor <ArrowUpRight size={13} /></button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-[#e4e8df] bg-[#fbfcf8]/80 px-5 backdrop-blur-xl sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <button className="rounded-xl p-2 text-[#587064] hover:bg-[#edf2e9] lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
              <p className="font-display text-[19px] font-semibold tracking-[-0.04em] text-[#153d2c] lg:hidden">Mavuno</p>
              <div className="hidden items-center gap-2 text-[12px] font-medium text-[#8a9a8e] sm:flex"><MapPin size={14} className="text-[#d78351]" /> Nyeri, Kenya <ChevronDown size={14} /></div>
            </div>
            <div className="flex items-center gap-2.5 sm:gap-5">
              <button onClick={() => setLanguage(language === "EN" ? "SW" : "EN")} className="hidden items-center gap-2 rounded-xl px-2 py-2 text-[11px] font-bold text-[#6f7e72] hover:bg-[#edf2e9] sm:flex"><Globe2 size={15} /> {language} <ChevronDown size={13} /></button>
              <button onClick={() => toast("You’re all caught up for now.")} className="relative rounded-xl p-2 text-[#64776a] hover:bg-[#edf2e9]" aria-label="Notifications"><Bell size={19} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#df8754] ring-2 ring-[#fbfcf8]" /></button>
              <div className="hidden h-8 w-px bg-[#e0e6dd] sm:block" />
              <button onClick={() => toast("Profile settings will be available soon.")} className="flex items-center gap-2.5 rounded-xl p-1.5 hover:bg-[#edf2e9]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d9e8b9] font-display text-[13px] font-semibold text-[#426144]">JM</div>
                <div className="hidden text-left sm:block"><p className="text-[12px] font-bold text-[#30473a]">Jane Mwangi</p><p className="text-[10px] text-[#91a095]">Farmer account</p></div>
                <ChevronDown size={14} className="hidden text-[#829289] sm:block" />
              </button>
            </div>
          </header>
          <div className="mx-auto max-w-[1430px] px-5 pb-28 pt-8 sm:px-8 lg:px-12 lg:pb-12 lg:pt-10">{children}</div>
        </main>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-[#e0e7dc] bg-[#fbfcf8]/95 px-2 py-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around">
          <Link href="/" className={`flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[9px] font-bold ${isActive("/") ? "text-[#2d704b]" : "text-[#95a196]"}`}><LayoutDashboard size={18} /> Home</Link>
          <Link href="/diagnose" className="-mt-6 flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-full border-4 border-[#f5f6f0] bg-[#153d2c] text-[9px] font-bold text-[#d8ec75] shadow-[0_7px_18px_rgba(21,61,44,0.23)]"><ScanLine size={19} /> Scan</Link>
          <Link href="/tasks" className={`flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[9px] font-bold ${isActive("/tasks") ? "text-[#2d704b]" : "text-[#95a196]"}`}><ListTodo size={18} /> Tasks</Link>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button className="absolute inset-0 bg-[#153d2c]/30 backdrop-blur-sm" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
          <aside className="absolute left-0 top-0 flex h-full w-[280px] flex-col bg-[#fbfcf8] p-5 shadow-2xl">
            <div className="flex items-center justify-between"><Logo /><button onClick={() => setMenuOpen(false)} className="rounded-xl p-2 text-[#7d8e81]"><X size={19} /></button></div>
            <div className="mt-8"><NavLinks onClick={() => setMenuOpen(false)} /></div>
          </aside>
        </div>
      )}
    </div>
  );
}