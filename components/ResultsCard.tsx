"use client";
import { AlertTriangle, ScanSearch, ShieldCheck, XCircle } from "lucide-react";
import { useState } from "react";
import type { ImageResult } from "@/lib/api";

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-300"><span>{label}</span><span>{value.toFixed(1)}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function ResultsCard({ result, previewUrl }: { result: ImageResult; previewUrl: string }) {
  const [showCam, setShowCam] = useState(false);
  const fake = result.prediction === "FAKE";
  const uncertain = result.prediction === "UNCERTAIN";
  return (
    <article className="glass p-5" aria-label={`Result for ${result.filename}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={showCam && result.gradcam_png_base64 ? `data:image/png;base64,${result.gradcam_png_base64}` : previewUrl}
        alt={`Analyzed image ${result.filename}`} className="h-64 w-full rounded-xl bg-black/30 object-contain" />
      <p className="mt-3 truncate text-sm text-slate-400" title={result.filename}>{result.filename}</p>

      {!result.success ? (
        <div role="alert" className="mt-4 flex gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
          <XCircle className="h-5 w-5 shrink-0" aria-hidden />
          <div><p className="font-semibold">Could not analyze this image</p><p className="mt-1">{result.error}</p></div>
        </div>
      ) : (
        <>
          <div className={`mt-4 flex items-center justify-between rounded-xl border p-4 ${fake ? "border-orange-400/40 bg-orange-400/10" : uncertain ? "border-amber-400/40 bg-amber-400/10" : "border-emerald-400/40 bg-emerald-400/10"}`}>
            <div className="flex items-center gap-3">
              {fake || uncertain ? <AlertTriangle className={`h-7 w-7 ${fake ? "text-orange-300" : "text-amber-300"}`} aria-hidden /> : <ShieldCheck className="h-7 w-7 text-emerald-300" aria-hidden />}
              <span className={`text-2xl font-extrabold ${fake ? "text-orange-300" : uncertain ? "text-amber-300" : "text-emerald-300"}`}>{result.prediction}</span>
            </div>
            <div className="text-right"><p className="text-2xl font-bold text-white">{result.confidence?.toFixed(1)}%</p><p className="text-xs text-slate-400">confidence</p></div>
          </div>
          <div className="mt-4 space-y-3">
            <Bar label="REAL probability" value={result.probabilities?.real ?? 0} color="bg-emerald-400" />
            <Bar label="FAKE probability" value={result.probabilities?.fake ?? 0} color="bg-orange-400" />
          </div>
          {uncertain && (
            <p className="mt-2 text-xs text-amber-200/80">
              Too close to call: this image may come from a source or generator the model was not trained on.
            </p>
          )}
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div><dt className="text-slate-400">Face detection</dt><dd className="font-medium text-white">{result.face_detected ? "Face found" : "No face"}</dd></div>
            <div><dt className="text-slate-400">Processing time</dt><dd className="font-medium text-white">{result.processing_time_ms} ms</dd></div>
          </dl>
          {result.gradcam_png_base64 && (
            <div className="mt-4">
              <button type="button" className="btn-ghost !py-2" aria-pressed={showCam} onClick={() => setShowCam(!showCam)}>
                <ScanSearch className="h-4 w-4" aria-hidden /> {showCam ? "Show original" : "Show attention heatmap"}
              </button>
              {showCam && <p className="mt-2 text-xs text-slate-400">Grad-CAM on the RGB branch: highlights regions that influenced the prediction. It is not proof of manipulation.</p>}
            </div>
          )}
        </>
      )}
    </article>
  );
}
