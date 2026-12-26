"use client";
import { Loader2, RefreshCcw, ScanFace, ServerOff, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getHealth, predictPair, type Health, type ImageResult } from "@/lib/api";
import ImageUploader from "./ImageUploader";
import ResultsCard from "./ResultsCard";

export default function Analyzer() {
  const [files, setFiles] = useState<[File | null, File | null]>([null, null]);
  const [results, setResults] = useState<ImageResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [health, setHealth] = useState<Health | null>(null);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    getHealth().then((h) => { setHealth(h); setOffline(false); }).catch(() => setOffline(true));
  }, []);

  const selected = files.filter((f): f is File => f !== null);
  const urls = useMemo(() => (results ? selected.map((f) => URL.createObjectURL(f)) : []), [results, files]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => urls.forEach((u) => u && URL.revokeObjectURL(u)), [urls]);

  const ready = !!health?.ready;
  const canAnalyze = ready && selected.length >= 1 && !loading;

  async function analyze() {
    if (selected.length === 0 || loading) return;
    setLoading(true); setError(null); setResults(null);
    try {
      setResults(await predictPair(selected));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function reset() { setFiles([null, null]); setResults(null); setError(null); }

  return (
    <section id="analyze" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="section-title">Upload Two Images for Analysis</h2>
        <p className="mt-3 text-slate-300">Select two face images to analyze them independently using our AI detection model.</p>
      </div>

      {offline && (
        <div role="alert" className="mx-auto mt-8 flex max-w-2xl gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
          <ServerOff className="h-5 w-5 shrink-0" aria-hidden /> The analysis server is offline. Start the backend and refresh this page.
        </div>
      )}
      {health && !health.ready && (
        <div role="status" className="mx-auto mt-8 flex max-w-2xl gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
          <TriangleAlert className="h-5 w-5 shrink-0" aria-hidden />
          <span><strong>Model not trained yet.</strong> {health.detail ?? "Predictions are disabled until a trained checkpoint is available."}</span>
        </div>
      )}

      {!results ? (
        <>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <ImageUploader label="First Image" file={files[0]} onChange={(f) => setFiles([f, files[1]])} disabled={loading} />
            <ImageUploader label="Second Image" file={files[1]} onChange={(f) => setFiles([files[0], f])} disabled={loading} />
          </div>
          {error && <p role="alert" className="mt-6 text-center text-sm text-red-300">{error}</p>}
          <div className="mt-8 flex flex-col items-center gap-3">
            <button type="button" className="btn-primary min-w-56" disabled={!canAnalyze} onClick={analyze}>
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Analyzing…</> : <><ScanFace className="h-4 w-4" aria-hidden /> Analyze Images</>}
            </button>
            {!loading && selected.length === 0 && <p className="text-xs text-slate-500">Add at least one image to enable analysis.</p>}
          </div>
        </>
      ) : (
        <div className="mt-10">
          <div className="grid gap-6 md:grid-cols-2">
            {results.map((r, i) => <ResultsCard key={r.image_id} result={r} previewUrl={urls[i]} />)}
          </div>
          <p className="mt-6 text-center text-sm text-slate-400">Confidence represents the model&apos;s predicted probability, not a guarantee of correctness.</p>
          <div className="mt-6 flex justify-center">
            <button type="button" className="btn-ghost" onClick={reset}><RefreshCcw className="h-4 w-4" aria-hidden /> Analyze Another Pair</button>
          </div>
        </div>
      )}
    </section>
  );
}
