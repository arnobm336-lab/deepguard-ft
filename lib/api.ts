export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
export const MAX_UPLOAD_MB = Number(process.env.NEXT_PUBLIC_MAX_UPLOAD_MB ?? "10");

export interface Health {
  status: string;
  model_loaded: boolean;
  detector_loaded: boolean;
  ready: boolean;
  model_version: string | null;
  device: string;
  detail: string | null;
}

export interface SplitMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  num_images: number;
}

export interface ModelInfo {
  model_name: string;
  model_version: string;
  architecture: string;
  input_size: number;
  supported_formats: string[];
  trained: boolean;
  metrics_available: boolean;
  metrics: { in_distribution?: SplitMetrics; cross_source?: SplitMetrics } | null;
}

export interface ImageResult {
  image_id: number;
  filename: string;
  success: boolean;
  prediction: "REAL" | "FAKE" | "UNCERTAIN" | null;
  confidence: number | null;
  probabilities: { real: number; fake: number } | null;
  face_detected: boolean;
  processing_time_ms: number;
  error: string | null;
  gradcam_png_base64: string | null;
}

export class ApiError extends Error {}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { cache: "no-store", ...init });
  } catch {
    throw new ApiError("Cannot reach the analysis server. Make sure the backend is running.");
  }
  if (!res.ok) {
    let detail = `Server error (${res.status}).`;
    try {
      const body = await res.json();
      if (typeof body.detail === "string") detail = body.detail;
    } catch {
      /* keep default message */
    }
    throw new ApiError(detail);
  }
  return res.json() as Promise<T>;
}

export const getHealth = () => request<Health>("/api/health");
export const getModelInfo = () => request<ModelInfo>("/api/model-info");

export async function predictPair(files: File[]): Promise<ImageResult[]> {
  const form = new FormData();
  files.forEach((f) => form.append("files", f));
  const data = await request<{ success: boolean; results: ImageResult[] }>("/api/predict?gradcam=true", {
    method: "POST",
    body: form,
  });
  return data.results;
}
