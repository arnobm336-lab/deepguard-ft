import { ScanFace } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-bold text-white"><ScanFace className="h-5 w-5 text-cyan-300" aria-hidden /> DeepGuard</p>
          <p className="mt-3 text-sm text-slate-400">AI-based face image analysis using RGB and frequency features.</p>
        </div>
        <nav aria-label="Footer" className="text-sm text-slate-300">
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#how-it-works" className="hover:text-white">How It Works</a></li>
            <li><a href="#technology" className="hover:text-white">Technology</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
          </ul>
        </nav>
        <p className="text-sm text-slate-400">Built with Next.js, TypeScript, Tailwind CSS, FastAPI, PyTorch, EfficientNet and MTCNN.</p>
      </div>
      <div className="border-t border-white/10 px-4 py-6 text-center text-xs text-slate-500">
        <p>AI-generated image detection is probabilistic. Results are not definitive proof that an image is real or fake.</p>
        <p className="mt-2">© {new Date().getFullYear()} DeepGuard. All rights reserved.</p>
      </div>
    </footer>
  );
}
