import { Trash2 } from "lucide-react";

export function formatSize(bytes: number): string {
  return bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

interface Props { url: string; file: File; onRemove: () => void; disabled?: boolean }

export default function ImagePreview({ url, file, onRemove, disabled }: Props) {
  return (
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={`Preview of ${file.name}`} className="h-64 w-full rounded-xl bg-black/30 object-contain" />
      <div className="mt-3 flex items-center justify-between gap-3 text-sm">
        <div className="min-w-0">
          <p className="truncate font-medium text-white" title={file.name}>{file.name}</p>
          <p className="text-slate-400">{formatSize(file.size)}</p>
        </div>
        <button type="button" onClick={onRemove} disabled={disabled} className="btn-ghost !px-3 !py-2" aria-label={`Remove ${file.name}`}>
          <Trash2 className="h-4 w-4" aria-hidden /> Remove
        </button>
      </div>
    </div>
  );
}
