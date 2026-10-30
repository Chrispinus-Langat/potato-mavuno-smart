import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, ImagePlus, Loader2, ScanLine, Sun, UploadCloud, X, Focus, Leaf, RotateCcw } from "lucide-react";
import AppLayout, { PageHeader } from "@/components/AppLayout";
import { trpc } from "@/lib/trpc";

const tips = [
  { icon: Sun, text: "Take the photo in daylight, without flash." },
  { icon: Focus, text: "Fill the frame with one leaf or tuber." },
  { icon: Leaf, text: "Include both healthy and affected parts." },
];

const parts = ["leaf", "stem", "tuber"] as const;
type Part = (typeof parts)[number];

const severityStyle: Record<string, string> = {
  none: "bg-[#e5f1df] text-[#4a955f]",
  mild: "bg-[#f6efd9] text-[#8f7042]",
  moderate: "bg-[#fbeddf] text-[#bd713e]",
  severe: "bg-[#f9e0dc] text-[#b5472f]",
};

// Shrink the photo before upload: phone photos are several MB, 1280px is plenty for diagnosis.
async function prepareImage(file: File, max = 1280) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return { imageBase64: canvas.toDataURL("image/jpeg", 0.85).split(",")[1], mediaType: "image/jpeg" as const };
}

type Recent = { crop: string; result: string; when: string; ok: boolean };

export default function Diagnose() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [part, setPart] = useState<Part>("leaf");
  const [recent, setRecent] = useState<Recent[]>([
    { crop: "Leaf · Kiamaina North", result: "Healthy", when: "Yesterday", ok: true },
    { crop: "Leaf · Rware Valley", result: "Late blight", when: "3 days ago", ok: false },
  ]);

  const scan = trpc.diagnose.scan.useMutation({
    onSuccess: (r) => {
      setRecent((list) => [{ crop: `${r.plantPart || part} photo`, result: r.isPotato ? r.condition : "Not a potato", when: "Just now", ok: r.status === "healthy" }, ...list].slice(0, 5));
    },
    onError: (e) => toast(e.message || "The scan failed. Please try again."),
  });
  const result = scan.data;

  useEffect(() => {
    if (!file) return setPreview("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (f?: File) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return toast("Please choose an image file (JPG or PNG).");
    setFile(f);
    scan.reset();
  };

  const runScan = async () => {
    if (!file) return;
    try {
      const img = await prepareImage(file);
      scan.mutate({ ...img, plantPart: part });
    } catch {
      toast("We couldn’t read that photo. Try a JPG or PNG.");
    }
  };

  const reset = () => { setFile(null); scan.reset(); };

  return (
    <AppLayout>
      <PageHeader eyebrow="AI powered" title="Diagnose your crop" subtitle="Upload a photo of a leaf, stem or tuber and get a quick health check with a treatment plan." />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.8fr)]">
        <div className="space-y-5">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files?.[0]); }}
            className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[24px] border-2 border-dashed border-[#c5d6b4] bg-[#fbfcf8] p-6 text-center"
          >
            {preview ? (
              <>
                <img src={preview} alt="Selected crop" className="max-h-[300px] rounded-2xl object-contain" />
                <button onClick={reset} className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#587064] shadow" aria-label="Remove photo"><X size={16} /></button>
              </>
            ) : (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e4f1dc] text-[#3c754f]"><ImagePlus size={26} /></div>
                <p className="mt-4 font-display text-[22px] font-semibold tracking-[-0.03em] text-[#214633]">Drop a photo here</p>
                <p className="mt-1 text-[12px] text-[#8a9a8e]">or choose one from your phone or computer</p>
              </>
            )}
            <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />

            <div className="mt-5 flex gap-2" role="radiogroup" aria-label="Plant part">
              {parts.map((p) => (
                <button key={p} role="radio" aria-checked={part === p} onClick={() => setPart(p)} className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold capitalize ${part === p ? "bg-[#e6f1df] text-[#1d6847]" : "text-[#8a9a8e] hover:bg-[#edf2e9]"}`}>{p}</button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button onClick={() => input.current?.click()} disabled={scan.isPending} className="flex items-center gap-2 rounded-xl bg-[#d8ec75] px-4 py-3 text-[12px] font-extrabold text-[#244c36] hover:bg-[#e5f691] active:scale-[0.97] disabled:opacity-60"><UploadCloud size={16} /> {file ? "Change photo" : "Upload photo"}</button>
              {file && <button onClick={runScan} disabled={scan.isPending} className="flex items-center gap-2 rounded-xl bg-[#153d2c] px-4 py-3 text-[12px] font-bold text-white hover:bg-[#245d43] disabled:opacity-60">{scan.isPending ? <Loader2 size={16} className="animate-spin" /> : <ScanLine size={16} />} {scan.isPending ? "Scanning…" : "Scan photo"}</button>}
            </div>
          </div>

          {scan.isPending && (
            <p className="rounded-xl bg-[#f3f6ef] px-4 py-3 text-[12px] text-[#6f7e72]">Studying your photo… this can take up to a minute. Please keep this page open.</p>
          )}

          {scan.isError && (
            <div className="flex items-start gap-3 rounded-[20px] border border-[#f0d4cb] bg-[#fdf3ef] p-5 text-[13px] text-[#8c4a33]">
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
              <p>{scan.error.message || "The scan failed. Please try again."}</p>
            </div>
          )}

          {result && !result.isPotato && (
            <div className="rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] p-6">
              <h2 className="font-display text-[22px] font-semibold tracking-[-0.04em] text-[#214633]">We couldn’t see a potato plant</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#78897d]">{result.summary}</p>
              <button onClick={reset} className="mt-4 flex items-center gap-2 text-[12px] font-bold text-[#387452]"><RotateCcw size={14} /> Try another photo</button>
            </div>
          )}

          {result && result.isPotato && (
            <div className="rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8] p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold text-[#99a69c] capitalize">{result.plantPart} · {result.swahiliName}</p>
                  <h2 className="mt-1 font-display text-[28px] font-semibold tracking-[-0.04em] text-[#214633]">{result.condition}</h2>
                </div>
                <div className="flex gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${severityStyle[result.severity] ?? severityStyle.mild}`}>{result.severity === "none" ? "No damage" : `${result.severity} severity`}</span>
                  <span className="rounded-full bg-[#f3f6ef] px-2.5 py-1 text-[10px] font-bold capitalize text-[#6f7e72]">{result.confidence} confidence</span>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-[#4b6455]">{result.summary}</p>

              {result.signs.length > 0 && (
                <div className="mt-5"><h3 className="text-[12px] font-bold text-[#355141]">What we see in the photo</h3>
                  <ul className="mt-2 space-y-2 text-[13px] text-[#4b6455]">{result.signs.map((s) => <li key={s} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ab08a]" />{s}</li>)}</ul></div>
              )}
              {result.treatment.length > 0 && (
                <div className="mt-5"><h3 className="text-[12px] font-bold text-[#355141]">What to do now</h3>
                  <ol className="mt-2 space-y-2.5 text-[13px] text-[#4b6455]">{result.treatment.map((s, i) => <li key={s} className="flex gap-3"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6f1df] text-[10px] font-bold text-[#1d6847]">{i + 1}</span>{s}</li>)}</ol></div>
              )}
              {result.prevention.length > 0 && (
                <div className="mt-5"><h3 className="text-[12px] font-bold text-[#355141]">Prevent it next time</h3>
                  <ul className="mt-2 space-y-2 text-[13px] text-[#4b6455]">{result.prevention.map((s) => <li key={s} className="flex gap-2.5"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#4b9861]" />{s}</li>)}</ul></div>
              )}

              {result.seeExpert && (
                <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#fbeddf] p-4 text-[12px] text-[#8c5a36]"><AlertTriangle size={16} className="mt-0.5 shrink-0" /><p>Please show this to your local agricultural extension officer or agrovet before treating.</p></div>
              )}
              <p className="mt-5 text-[11px] leading-relaxed text-[#99a69c]">This is AI guidance from a photo, not a lab test. Always follow the product label for chemical rates.</p>
              <button onClick={reset} className="mt-4 flex items-center gap-2 text-[12px] font-bold text-[#387452]"><RotateCcw size={14} /> Scan another photo</button>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-[20px] bg-[#153d2c] p-6 text-white">
            <h3 className="font-display text-[20px] font-semibold tracking-[-0.03em]">For a clear result</h3>
            <ul className="mt-4 space-y-3">
              {tips.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-[12px] text-[#c4d8c7]"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25543b] text-[#d8ec75]"><Icon size={15} /></span>{text}</li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-[#e5e9e0] bg-[#fbfcf8]">
            <p className="border-b border-[#edf0ea] px-5 py-4 font-display text-[18px] font-semibold tracking-[-0.03em] text-[#214633]">Recent scans</p>
            <div className="divide-y divide-[#edf0ea]">
              {recent.map((r, i) => (
                <div key={`${r.crop}-${i}`} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div><p className="text-[12px] font-bold capitalize text-[#3a5143]">{r.crop}</p><p className="text-[10px] text-[#99a69d]">{r.when}</p></div>
                  <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${r.ok ? "bg-[#e5f1df] text-[#4a955f]" : "bg-[#fbeddf] text-[#bd713e]"}`}>{r.result}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}