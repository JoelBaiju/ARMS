"use client";

import { Suspense, useEffect, useState } from "react";
import { Camera as CameraIcon, Trash2, Plus, Upload, ArrowLeft, Sparkles, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";
import api from "../../lib/api";
import { useRouter, useSearchParams } from "next/navigation";

function ReviewPageContent() {
  const [images, setImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const returnId = searchParams.get("returnId") || "";
  const inspectorId = searchParams.get("inspectorId") || "inspector-1";

  useEffect(() => {
    let cancelled = false;

    const restorePendingImage = async () => {
      if (typeof window === "undefined") return;
      const stored = window.sessionStorage.getItem("pendingInspectionFile");
      if (!stored) return;

      try {
        const payload = JSON.parse(stored);
        if (!payload?.dataUrl) return;
        const response = await fetch(payload.dataUrl);
        const blob = await response.blob();
        const file = new File([blob], payload.name || "garment_capture.jpg", { type: payload.type || "image/jpeg" });
        if (cancelled) return;
        const objectUrl = URL.createObjectURL(file);
        setImages([objectUrl]);
        setFiles([file]);
        window.sessionStorage.removeItem("pendingInspectionFile");
      } catch (err) {
        console.error("Unable to restore pending inspection file", err);
      }
    };

    restorePendingImage();
    return () => {
      cancelled = true;
    };
  }, []);

  const addFromFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImages((prev) => [...prev, url]);
    setFiles((prev) => [...prev, file]);
  };

  const remove = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadNow = async () => {
    if (!returnId || !images.length) return;
    setUploading(true);
    setProgress(0);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("inspector_id", inspectorId);
      for (const file of files) {
        fd.append("images", file, file.name || `garment_${Date.now()}.jpg`);
      }
      const data = await api.uploadInspectionImages(returnId, inspectorId, fd, (loaded, total) => {
        if (total) setProgress(Math.round((loaded / total) * 100));
      });
      const qs = new URLSearchParams();
      qs.set("payload", JSON.stringify(data));
      router.push(`/processing?${qs.toString()}`);
    } catch (err) {
      setError(err.message || "Upload failed. Please retry.");
    } finally {
      setUploading(false);
      setProgress(null);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      <section className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <ArrowLeft className="size-4" /> Back
        </button>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="size-3.5" /> Step 3 of 5: Photo Review ({images.length} Captured)
        </div>
      </section>

      <section className="card space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Review Garment Photos</h1>
            <p className="text-xs text-slate-500">Verify collar, seam, and care tag photos before AI analysis</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((url, idx) => (
            <motion.div
              key={url}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-md"
            >
              <img src={url} alt={`garment-${idx}`} className="h-44 w-full object-cover transition-transform group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-white drop-shadow">Photo #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => remove(idx)}
                  className="flex size-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-md transition-transform hover:scale-110"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </motion.div>
          ))}

          <button
            type="button"
            onClick={() => document.getElementById("more-file").click()}
            className="flex h-44 flex-col items-center justify-center space-y-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 text-slate-500 transition-colors hover:border-indigo-500 hover:bg-indigo-50/30 hover:text-indigo-600"
          >
            <Plus className="size-6" />
            <span className="text-xs font-semibold">Add Photo Angle</span>
          </button>
        </div>

        <input id="more-file" type="file" accept="image/*" capture="environment" className="hidden" onChange={addFromFile} />

        <div className="space-y-3 pt-2">
          <button
            onClick={uploadNow}
            disabled={uploading || !images.length}
            className="btn-primary disabled:opacity-50"
          >
            <Upload className="mr-2 size-5" />
            {uploading ? "Uploading & Analyzing Image..." : "Upload & Run AI Triage Inspection"}
          </button>

          {uploading && progress !== null && (
            <div className="space-y-1.5 rounded-2xl bg-indigo-50 p-3">
              <div className="flex justify-between text-xs font-semibold text-indigo-900">
                <span>Transmitting image to YOLO AI Engine...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-indigo-200">
                <motion.div className="h-full bg-indigo-600 rounded-full" animate={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {error && <p className="text-center text-sm font-semibold text-red-600">{error}</p>}
        </div>
      </section>
    </div>
  );
}

export default function ReviewPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-slate-600">Loading photo review…</div>}>
      <ReviewPageContent />
    </Suspense>
  );
}


