"use client";
import { ImagePlus, UploadCloud } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { MAX_UPLOAD_MB } from "@/lib/api";
import ImagePreview from "./ImagePreview";

const ACCEPT = ".jpg,.jpeg,.png,.webp,.bmp,.tif,.tiff,image/jpeg,image/png,image/webp,image/bmp,image/tiff";
const OK_TYPES = ["image/jpeg", "image/png", "image/webp", "image/bmp", "image/tiff"];

interface Props { label: string; file: File | null; onChange: (f: File | null) => void; disabled?: boolean }

export default function ImageUploader({ label, file, onChange, disabled }: Props) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  function accept(f: File | undefined) {
    if (!f) return;
    if (!OK_TYPES.includes(f.type)) return setError("Unsupported file type. Use JPG, PNG, WEBP, BMP or TIFF.");
    if (f.size > MAX_UPLOAD_MB * 1024 * 1024) return setError(`File is larger than ${MAX_UPLOAD_MB} MB.`);
    setError(null);
    onChange(f);
  }

  return (
    <div className="glass p-5">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-300">{label}</h3>
      {file && url ? (
        <ImagePreview url={url} file={file} disabled={disabled} onRemove={() => { onChange(null); if (inputRef.current) inputRef.current.value = ""; }} />
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); if (!disabled) setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); if (!disabled) accept(e.dataTransfer.files[0]); }}
          className={`flex h-64 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-4 text-center transition ${
            drag ? "border-cyan-300 bg-cyan-300/10" : "border-white/15"
          }`}
        >
          <UploadCloud className="h-9 w-9 text-slate-400" aria-hidden />
          <p className="text-sm text-slate-300">Drag and drop an image here</p>
          <label htmlFor={inputId} className={`btn-ghost cursor-pointer ${disabled ? "pointer-events-none opacity-40" : ""}`}>
            <ImagePlus className="h-4 w-4" aria-hidden /> Browse Files
          </label>
          <p className="text-xs text-slate-500">JPG, PNG, WEBP, BMP, TIFF · up to {MAX_UPLOAD_MB} MB</p>
        </div>
      )}
      <input id={inputId} ref={inputRef} type="file" accept={ACCEPT} className="sr-only" disabled={disabled}
        onChange={(e) => accept(e.target.files?.[0])} />
      {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
    </div>
  );
}
