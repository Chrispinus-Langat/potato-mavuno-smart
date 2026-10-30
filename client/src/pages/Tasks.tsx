import { useState } from "react";
import { toast } from "sonner";
import { Check, Plus, Trash2 } from "lucide-react";
import AppLayout, { PageHeader } from "@/components/AppLayout";

type Task = { id: number; title: string; field: string; when: string; done: boolean };

const initial: Task[] = [
  { id: 1, title: "Scout field B", field: "Kiamaina East", when: "Today, 2:00 PM", done: false },
  { id: 2, title: "Hill up potato rows", field: "Rware Valley", when: "Tomorrow, 8:00 AM", done: false },
  { id: 3, title: "Apply fungicide after rain", field: "Kiamaina North", when: "Thu, 7:30 AM", done: false },
  { id: 4, title: "Check seed storage", field: "All fields", when: "Done yesterday", done: true },
];

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initial);
  const [filter, setFilter] = useState<"open" | "done" | "all">("open");
  const [title, setTitle] = useState("");

  const add = () => {
    if (!title.trim()) return toast("Type what needs doing first.");
    setTasks([{ id: Date.now(), title: title.trim(), field: "All fields", when: "No date set", done: false }, ...tasks]);
    setTitle("");
  };
  const toggle = (id: number) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id: number) => setTasks(tasks.filter((t) => t.id !== id));
  const shown = tasks.filter((t) => filter === "all" || (filter === "done" ? t.done : !t.done));
  const open = tasks.filter((t) => !t.done).length;

  return (
    <AppLayout>
      <PageHeader eyebrow={`${open} to do`} title="Tasks" subtitle="Stay on top of scouting, spraying and field work." />
      <div className="max-w-3xl">
        <div className="flex gap-2 rounded-2xl border border-[#e5e9e0] bg-[#fbfcf8] p-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="Add a task, e.g. Scout field A" className="min-w-0 flex-1 bg-transparent px-3 text-[13px] outline-none placeholder:text-[#a2aea4]" />
          <button onClick={add} className="flex items-center gap-1.5 rounded-xl bg-[#153d2c] px-4 py-2.5 text-[12px] font-bold text-white hover:bg-[#245d43]"><Plus size={15} /> Add</button>
        </div>

        <div className="mt-5 flex gap-2">
          {(["open", "done", "all"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold capitalize ${filter === f ? "bg-[#e6f1df] text-[#1d6847]" : "text-[#8a9a8e] hover:bg-[#edf2e9]"}`}>{f}</button>
          ))}
        </div>

        <div className="mt-4 divide-y divide-[#edf0ea] overflow-hidden rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8]">
          {shown.length === 0 && <p className="px-5 py-10 text-center text-[13px] text-[#8a9a8e]">Nothing here. Add a task above to get started.</p>}
          {shown.map((t) => (
            <div key={t.id} className="flex items-center gap-3 px-5 py-4">
              <button onClick={() => toggle(t.id)} aria-label={t.done ? "Mark as not done" : "Mark as done"} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${t.done ? "border-[#70a268] bg-[#70a268] text-white" : "border-[#c5d1c3]"}`}>{t.done && <Check size={13} />}</button>
              <div className="min-w-0 flex-1">
                <p className={`text-[13px] font-bold ${t.done ? "text-[#a0aca1] line-through" : "text-[#355141]"}`}>{t.title}</p>
                <p className="mt-0.5 text-[11px] text-[#99a69c]">{t.field} · {t.when}</p>
              </div>
              <button onClick={() => remove(t.id)} className="rounded-lg p-2 text-[#a4b0a5] hover:bg-[#f3f6ef] hover:text-[#bd713e]" aria-label="Delete task"><Trash2 size={15} /></button>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}