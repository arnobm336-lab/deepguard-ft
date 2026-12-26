import { Activity, Layers, ScanFace, ArrowRight } from "lucide-react";

const features = [
  { icon: Layers, label: "RGB Feature Analysis" },
  { icon: Activity, label: "Frequency Analysis" },
  { icon: ScanFace, label: "Deep Learning Detection" },
];

function FaceScan() {
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label="Face being scanned by an AI system" className="mx-auto w-full max-w-sm">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="280" height="280" rx="28" fill="rgba(255,255,255,0.04)" stroke="url(#g)" strokeWidth="1.5" />
      <ellipse cx="160" cy="150" rx="62" ry="78" fill="none" stroke="url(#g)" strokeWidth="2" />
      <circle cx="136" cy="135" r="6" fill="#22d3ee" /><circle cx="184" cy="135" r="6" fill="#22d3ee" />
      <path d="M140 185 Q160 202 180 185" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" />
      <path d="M160 140 L156 168 L166 168" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {[[56, 56], [264, 56], [56, 264], [264, 264]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y + (y < 160 ? 22 : -22)} V${y} H${x + (x < 160 ? 22 : -22)}`} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
      ))}
      <line x1="48" y1="150" x2="272" y2="150" stroke="#22d3ee" strokeOpacity="0.5" strokeDasharray="4 6" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="mb-4 text-sm font-medium tracking-wide text-cyan-300">Detect What&apos;s Real. Uncover What&apos;s Artificial.</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">Is It Real or AI Generated?</h1>
        <p className="mt-5 max-w-xl text-lg text-slate-300">
          Upload two images and let our deep learning system examine facial features and frequency patterns to identify
          potential AI-generated or manipulated faces.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#analyze" className="btn-primary">Analyze Images <ArrowRight className="h-4 w-4" aria-hidden /></a>
          <a href="#how-it-works" className="btn-ghost">How It Works</a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2"><Icon className="h-4 w-4 text-violet-300" aria-hidden />{label}</li>
          ))}
        </ul>
      </div>
      <div className="glass p-6"><FaceScan /></div>
    </section>
  );
}
