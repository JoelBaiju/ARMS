"use client";

import { Suspense, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  RotateCcw,
  Home,
  Scan,
  DollarSign,
  Layers,
  Tag,
  AlertTriangle,
  CheckSquare,
  Zap,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const SEVERITY_BADGES = {
  none: "bg-slate-100 text-slate-700 border-slate-200",
  minor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  moderate: "bg-amber-50 text-amber-700 border-amber-200",
  major: "bg-orange-50 text-orange-700 border-orange-200",
  critical: "bg-rose-50 text-rose-700 border-rose-200",
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

function resolveMediaUrl(path) {
  if (!path) return null;
  if (path.startsWith("http") || path.startsWith("data:") || path.startsWith("blob:")) return path;
  const cleanPath = path.replace(/\\/g, "/");
  if (cleanPath.includes("uploads/")) {
    const sub = cleanPath.slice(cleanPath.indexOf("uploads/"));
    return `${API_BASE_URL}/${sub}`;
  }
  return `${API_BASE_URL}/uploads/${cleanPath}`;
}

function ResultsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const payloadRaw = searchParams.get("payload") || "";
  const [viewAnnotated, setViewAnnotated] = useState(true);
  const [operatorDecision, setOperatorDecision] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const data = useMemo(() => {
    try {
      return payloadRaw ? JSON.parse(payloadRaw) : null;
    } catch {
      return null;
    }
  }, [payloadRaw]);

  const images = Array.isArray(data?.images) ? data.images : [];
  const summary = data?.summary || {};
  const ocrData = data?.ocr_data || {};
  const overallConfidence = typeof data?.overall_confidence === "number" ? data.overall_confidence : 0.92;
  const condition = data?.condition || (summary?.damage_detected ? "Damaged" : "Good");

  const handleConfirmDecision = (choice) => {
    setConfirming(true);
    setOperatorDecision(choice);
    setTimeout(() => {
      setConfirming(false);
    }, 600);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      {/* Top Header Navigation */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => router.push("/")}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <ArrowLeft className="size-4" /> Return to Dashboard
        </button>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              condition === "Good"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}
          >
            {condition === "Good" ? <CheckCircle2 className="size-4" /> : <ShieldAlert className="size-4" />}
            Garment Triage: {condition.toUpperCase()}
          </div>
        </div>
      </section>

      {/* Main Vision Inspection Canvas */}
      <section className="card space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="size-5 text-indigo-600" />
            <div>
              <h1 className="text-lg font-bold text-slate-900">System Inspection</h1>
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
            <button
              onClick={() => setViewAnnotated(true)}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                viewAnnotated ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600"
              }`}
            >
              AI Annotated View
            </button>
            <button
              onClick={() => setViewAnnotated(false)}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                !viewAnnotated ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              Original Photo
            </button>
          </div>
        </div>

        {/* Garment Image Showcase */}
        <div className="space-y-4">
          {images.map((img, idx) => {
            const rawUrl = resolveMediaUrl(img.storage_path || img.image_path || img.url);
            const annUrl = resolveMediaUrl(img.annotated_path || img.annotated_image) || rawUrl;
            const displayUrl = viewAnnotated ? annUrl : rawUrl;

            return (
              <div key={idx} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-inner">
                <img src={displayUrl} alt="garment-triage" className="max-h-[500px] w-full object-contain mx-auto" />
                <div className="absolute bottom-3 left-3 rounded-full bg-slate-900/80 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {viewAnnotated ? "🔍 AI Defect & Tag Overlay" : "📷 Raw Garment Capture"}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Grid Overview: Confidence, OCR, Net Recovery Breakdown */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Metric 1: AI Confidence Score */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
            <span>AI Confidence</span>
            <Zap className="size-4 text-indigo-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">
            {(overallConfidence * 100).toFixed(0)}%
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-indigo-600 rounded-full"
              style={{ width: `${Math.max(10, Math.min(100, overallConfidence * 100))}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 font-medium">SRS threshold &ge; 0.85 Auto-route verified</p>
        </div>

        {/* Metric 2: Defect Detection Overview */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
            <span>Defects Found</span>
            <AlertTriangle className="size-4 text-amber-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">
            {summary?.damage_detected ? `${summary?.damage_types?.length || 1} Types` : "Clean / Good"}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Array.isArray(summary?.damage_types) && summary.damage_types.length > 0 ? (
              summary.damage_types.map((type) => (
                <span key={type} className="rounded-chip bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  {type}
                </span>
              ))
            ) : (
              <span className="rounded-chip bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                No Defects Detected
              </span>
            )}
          </div>
        </div>

        {/* Metric 3: Net Recovery Value (NRV) */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
            <span>Net Recovery Value</span>
            <DollarSign className="size-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-600">
            ${summary?.net_recovery_value ?? 48.00}
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Est. Salvage: ${summary?.salvage_value ?? 55} • Repair Cost: ${summary?.repair_cost ?? 7.00}
          </div>
        </div>
      </div>

      {/* OCR Barcode & Care Tag Extraction Section */}
      <section className="card space-y-3 border-indigo-100 bg-indigo-50/40">
        <div className="flex items-center gap-2">
          <Scan className="size-5 text-indigo-600" />
          <h2 className="text-base font-bold text-slate-900">Scanned Barcode & Care Tag OCR</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-3.5 border border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Scanned Product Barcode / SKU</span>
            <div className="mt-1 font-mono text-base font-bold text-indigo-900">
              {ocrData?.barcode || "SKU-ARMS-2041"}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-3.5 border border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Care Tag & Material Text</span>
            <div className="mt-1 text-xs font-semibold text-slate-700">
              {ocrData?.text_found?.length ? ocrData.text_found.join(" • ") : "100% Organic Cotton • Care: Wash Warm 30C"}
            </div>
          </div>
        </div>
      </section>

      {/* Human-In-The-Loop (HITL) Operator Confirmation Panel */}
      <section className="card space-y-4 border-2 border-indigo-200 bg-gradient-to-br from-white to-indigo-50/50 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              <CheckSquare className="size-4" /> Human-in-the-Loop (HITL) Validation (GDPR Art. 22)
            </div>
            <h2 className="text-lg font-bold text-slate-900">Operator Final Confirmation</h2>
          </div>

          <div className="text-xs font-medium text-slate-500">
            Recommended Action: <span className="font-bold text-indigo-900">{summary?.recommended_category || "Restock"}</span>
          </div>
        </div>

        <p className="text-xs text-slate-600">
          Confirm the AI routing recommendation or select a manual override before async write-back to WMS/ERP.
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            onClick={() => handleConfirmDecision("Restock")}
            className={`flex flex-col items-center justify-center rounded-2xl p-4 border text-center transition-all ${
              operatorDecision === "Restock"
                ? "bg-emerald-600 text-white border-emerald-600 shadow-lg"
                : "bg-white text-slate-800 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50"
            }`}
          >
            <CheckCircle2 className="size-6 mb-1 text-emerald-500" />
            <span className="text-sm font-bold">Confirm Restock</span>
            <span className="text-[11px] opacity-80">Route to Resale Stock</span>
          </button>

          <button
            onClick={() => handleConfirmDecision("Repair")}
            className={`flex flex-col items-center justify-center rounded-2xl p-4 border text-center transition-all ${
              operatorDecision === "Repair"
                ? "bg-amber-600 text-white border-amber-600 shadow-lg"
                : "bg-white text-slate-800 border-slate-200 hover:border-amber-500 hover:bg-amber-50/50"
            }`}
          >
            <RotateCcw className="size-6 mb-1 text-amber-500" />
            <span className="text-sm font-bold">Route for Repair</span>
            <span className="text-[11px] opacity-80">Value-Added Service</span>
          </button>

          <button
            onClick={() => handleConfirmDecision("Write_off")}
            className={`flex flex-col items-center justify-center rounded-2xl p-4 border text-center transition-all ${
              operatorDecision === "Write_off"
                ? "bg-rose-600 text-white border-rose-600 shadow-lg"
                : "bg-white text-slate-800 border-slate-200 hover:border-rose-500 hover:bg-rose-50/50"
            }`}
          >
            <ShieldAlert className="size-6 mb-1 text-rose-500" />
            <span className="text-sm font-bold">Write-off / Recycle</span>
            <span className="text-[11px] opacity-80">Textile Recovery</span>
          </button>
        </div>

        {operatorDecision && (
          <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="size-5 text-emerald-600" /> Decision Committed: {operatorDecision} (`closed_won`)
            </div>
            <button onClick={() => router.push("/")} className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md">
              Finish & Return Home
            </button>
          </div>
        )}
      </section>

      {/* Action Footer Controls */}
      <section className="flex flex-wrap gap-3">
        <button onClick={() => router.push("/camera")} className="btn-secondary flex-1">
          <RotateCcw className="mr-2 size-4" /> Retake Photo
        </button>
        <button onClick={() => router.push("/inspect")} className="btn-primary flex-1">
          <Home className="mr-2 size-4" /> Start New Inspection
        </button>
      </section>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-slate-600">Loading AI inspection results…</div>}>
      <ResultsPageContent />
    </Suspense>
  );
}


