"use client";
import { useEffect, useState } from "react";
import { getModelInfo, type ModelInfo, type SplitMetrics } from "@/lib/api";

function MetricGrid({ title, note, m }: { title: string; note: string; m: SplitMetrics }) {
  const items = [
    ["Test Accuracy", `${(m.accuracy * 100).toFixed(1)}%`],
    ["Precision", `${(m.precision * 100).toFixed(1)}%`],
    ["Recall", `${(m.recall * 100).toFixed(1)}%`],
    ["F1-score", `${(m.f1 * 100).toFixed(1)}%`],
    ["Test images", String(m.num_images)],
  ];
  return (
    <div className="glass p-6">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-1 text-xs text-slate-400">{note}</p>
      <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {items.map(([k, v]) => (
          <div key={k}><dt className="text-xs text-slate-400">{k}</dt><dd className="mt-1 text-2xl font-bold text-white">{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export default function AccuracySection() {
  const [info, setInfo] = useState<ModelInfo | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { getModelInfo().then(setInfo).catch(() => setFailed(true)); }, []);

  const m = info?.metrics;
  return (
    <section id="evaluation" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="section-title text-center">Model Evaluation</h2>
      <div className="mt-8 space-y-6">
        {m?.in_distribution && <MetricGrid title="In-distribution test results" note="Held-out images from the same sources as training." m={m.in_distribution} />}
        {m?.cross_source && <MetricGrid title="Cross-source test results" note="Images from a source never used in training." m={m.cross_source} />}
        {!m && (
          <div className="glass p-6 text-center text-slate-300">
            {failed ? "Evaluation metrics unavailable (server offline)." : info && !info.trained ? "Model not trained yet." : "Evaluation metrics unavailable."}
          </div>
        )}
        <p className="mx-auto max-w-3xl text-center text-xs text-slate-400">
          Test accuracy measures how often the model was right on a held-out dataset; it is different from the confidence shown for a single prediction.
          In-distribution accuracy does not predict real-world accuracy.
        </p>
      </div>
    </section>
  );
}
