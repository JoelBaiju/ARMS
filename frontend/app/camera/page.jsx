"use client";

import { Suspense, useEffect, useState } from "react";
import { Camera as CameraIcon, ArrowLeft, Upload, Sparkles, Check, Image as ImageIcon, RefreshCw } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "../../lib/api";

const STORAGE_KEY = "pendingInspectionFile";

async function persistSelectedFile(file) {
  if (!file || typeof window === "undefined") return;
  const reader = new FileReader();
  const dataUrl = await new Promise((resolve, reject) => {
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("Unable to read the selected file."));
    reader.readAsDataURL(file);
  });
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ dataUrl, name: file.name, type: file.type }));
}

function CameraPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnId = searchParams.get("returnId") || "";
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isCreatingReturn, setIsCreatingReturn] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const onPick = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);
    setSelectedFile(file);
    await persistSelectedFile(file);
  };

  // Sample Garment Canvas Generator for Desktop Testing
  const generateSampleGarment = async (type = "stain") => {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");

    // Draw Garment Fabric Background (e.g. Navy Blue or Cream Robe/Garment)
    ctx.fillStyle = type === "stain" ? "#F8F4E6" : "#1E293B";
    ctx.fillRect(0, 0, 800, 800);

    // Fabric Texture
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    for (let i = 0; i < 800; i += 12) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 800);
      ctx.stroke();
    }

    // Draw Garment Collar & Seams
    ctx.strokeStyle = type === "stain" ? "#CBD5E1" : "#475569";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(400, 100, 180, 0, Math.PI);
    ctx.stroke();

    // Draw Defect or Tag
    if (type === "stain") {
      // Draw Coffee/Oil Stain
      const grad = ctx.createRadialGradient(480, 420, 10, 480, 420, 85);
      grad.addColorStop(0, "rgba(112, 66, 20, 0.85)");
      grad.addColorStop(0.6, "rgba(140, 85, 30, 0.60)");
      grad.addColorStop(1, "rgba(140, 85, 30, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(480, 420, 85, 60, Math.PI / 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "tear") {
      // Draw Seam Tear/Hole
      ctx.strokeStyle = "#DC2626";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(320, 500);
      ctx.lineTo(340, 560);
      ctx.lineTo(330, 620);
      ctx.stroke();

      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.ellipse(330, 560, 18, 45, Math.PI / 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Care Label / Barcode Tag
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(100, 140, 160, 90);
    ctx.fillStyle = "#000000";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("SKU-ARMS-2041", 110, 165);
    ctx.font = "10px sans-serif";
    ctx.fillText("100% Cotton | L", 110, 185);
    ctx.fillRect(110, 195, 140, 20);

    const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.92));
    const file = new File([blob], `garment_${type}_sample.jpg`, { type: "image/jpeg" });
    const nextUrl = URL.createObjectURL(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(nextUrl);
    setSelectedFile(file);
    await persistSelectedFile(file);
  };

  const continueToReview = async () => {
    if (!selectedFile) return;

    setError("");
    try {
      let nextReturnId = returnId;
      if (!nextReturnId) {
        setIsCreatingReturn(true);
        const created = await api.createReturn({
          customer_id: "CUST-CAM-FLOW",
          order_id: "ORD-CAM-2026",
          value_estimate: 65,
        });
        nextReturnId = created?.id || "";
      }

      if (!nextReturnId) {
        throw new Error("Unable to create return session for camera inspection.");
      }

      const qs = new URLSearchParams();
      qs.set("returnId", nextReturnId);
      router.push(`/review?${qs.toString()}`);
    } catch (err) {
      setError(err.message || "Unable to continue to review.");
    } finally {
      setIsCreatingReturn(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-12">
      <section className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <ArrowLeft className="size-4" /> Back
        </button>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="size-3.5" /> Step 2 of 5: Camera Triage
        </div>
      </section>

      <section className="card space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <CameraIcon className="size-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Capture Garment Photo</h1>
              <p className="text-xs text-slate-500">Position garment flat under clear lighting</p>
            </div>
          </div>
        </div>

        {/* Viewfinder Frame */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-dashed border-indigo-200 bg-slate-950 p-2 shadow-inner">
          {previewUrl ? (
            <div className="relative h-80 w-full overflow-hidden rounded-2xl">
              <img src={previewUrl} alt="preview" className="h-full w-full object-cover" />
              <div className="absolute inset-0 border-2 border-indigo-400/50 pointer-events-none rounded-2xl" />
              <div className="absolute top-3 right-3 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-bold text-white shadow-md backdrop-blur-md">
                Photo Ready ✓
              </div>
            </div>
          ) : (
            <div className="flex h-80 flex-col items-center justify-center space-y-3 rounded-2xl bg-slate-900/60 text-center text-slate-300">
              <CameraIcon className="size-12 text-indigo-400 animate-pulse" />
              <div>
                <p className="text-sm font-semibold text-white">Tap to take photo or choose file</p>
                <p className="text-xs text-slate-400">Position collar and care label inside alignment frame</p>
              </div>
            </div>
          )}

          {/* Camera Alignment Overlay Target Corner Markers */}
          <div className="absolute top-6 left-6 size-8 border-t-4 border-l-4 border-indigo-400 pointer-events-none rounded-tl-lg" />
          <div className="absolute top-6 right-6 size-8 border-t-4 border-r-4 border-indigo-400 pointer-events-none rounded-tr-lg" />
          <div className="absolute bottom-6 left-6 size-8 border-b-4 border-l-4 border-indigo-400 pointer-events-none rounded-bl-lg" />
          <div className="absolute bottom-6 right-6 size-8 border-b-4 border-r-4 border-indigo-400 pointer-events-none rounded-br-lg" />
        </div>

        {/* File Input */}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onPick}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white"
        />

        {/* Quick Sample Selector for Desktop Testing */}
     

        <button
          onClick={continueToReview}
          disabled={!selectedFile || isCreatingReturn}
          className="btn-accent disabled:opacity-50"
        >
          <Upload className="mr-2 size-5" />
          {isCreatingReturn ? "Initiating Inspection Session..." : "Continue to Review & Inspect"}
        </button>

        {error && <p className="text-center text-sm font-semibold text-red-600">{error}</p>}
      </section>
    </div>
  );
}

export default function CameraPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-slate-600">Loading camera viewfinder…</div>}>
      <CameraPageContent />
    </Suspense>
  );
}

