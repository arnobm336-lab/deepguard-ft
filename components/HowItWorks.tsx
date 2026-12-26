import { Brain, ScanFace, ShieldCheck, Upload } from "lucide-react";

const steps = [
  { n: "01", icon: Upload, title: "Upload Images", text: "Users upload two face images." },
  { n: "02", icon: ScanFace, title: "Face Detection", text: "MTCNN locates and crops the largest face." },
  { n: "03", icon: Brain, title: "Dual-Branch AI Analysis", text: "EfficientNet analyzes RGB features while the Frequency CNN examines frequency patterns." },
  { n: "04", icon: ShieldCheck, title: "Detection Results", text: "The fusion classifier predicts REAL or FAKE and returns confidence scores." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="section-title text-center">How It Works</h2>
      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ n, icon: Icon, title, text }) => (
          <li key={n} className="glass p-6">
            <div className="flex items-center justify-between">
              <Icon className="h-7 w-7 text-cyan-300" aria-hidden />
              <span className="text-sm font-semibold text-violet-300">{n}</span>
            </div>
            <h3 className="mt-5 font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm text-slate-300">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
