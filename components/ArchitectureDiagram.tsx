function Box({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "cyan" | "violet" }) {
  const tones = { slate: "border-white/15", cyan: "border-cyan-300/50 bg-cyan-300/5", violet: "border-violet-300/50 bg-violet-300/5" };
  return <div className={`rounded-xl border px-4 py-3 text-center text-sm font-medium text-white ${tones[tone]}`}>{children}</div>;
}
const Arrow = () => <div className="mx-auto h-5 w-px bg-white/25" aria-hidden />;

export default function ArchitectureDiagram() {
  return (
    <section id="technology" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="section-title text-center">Technology</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-300">
        The architecture below is the system design. Predictions are only enabled once a trained checkpoint is loaded.
      </p>
      <div className="glass mx-auto mt-10 max-w-3xl p-6 sm:p-8">
        <Box>Input Image</Box><Arrow />
        <Box>Face Detection &amp; Alignment (MTCNN)</Box><Arrow />
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-cyan-300">RGB Feature Branch</p>
            <Box tone="cyan">EfficientNet-B0</Box><Arrow /><Box tone="cyan">RGB Embedding</Box>
          </div>
          <div>
            <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-violet-300">Frequency Branch</p>
            <Box tone="violet">FFT Transformation</Box><Arrow /><Box tone="violet">Frequency CNN → Embedding</Box>
          </div>
        </div>
        <Arrow /><Box>Feature Fusion</Box><Arrow />
        <Box>Fully Connected Layers</Box><Arrow />
        <Box>REAL / FAKE Output</Box><Arrow />
        <Box>Confidence Score</Box>
      </div>
    </section>
  );
}
