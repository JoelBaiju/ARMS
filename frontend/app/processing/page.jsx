"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, CheckCircle2, Sparkles, Scan, FileSearch, ShieldCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const STAGES = [
  { title: "Transmitting photo to micro-hub...", icon: Scan },
  { title: "Running HSV stain & discoloration analysis...", icon: FileSearch },
  { title: "Analyzing Canny edge density for tears & holes...", icon: Cpu },
  { title: "Extracting barcode SKU & care tag OCR...", icon: Sparkles },
  { title: "Calculating Net Recovery Value & Disposition...", icon: ShieldCheck },
];

function ProcessingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [stageIndex, setStageIndex] = useState(0);
  const payloadRaw = searchParams.get("payload") || "";
  const data = useMemo(() => {
    try {
      return payloadRaw ? JSON.parse(payloadRaw) : null;
    } catch {
      return null;
    }
  }, [payloadRaw]);

  useEffect(() => {
    if (!payloadRaw) return;
    const interval = setInterval(() => {
      setStageIndex((prev) => prev + 1);
    }, 450);
    return () => clearInterval(interval);
  }, [payloadRaw]);

  useEffect(() => {
    if (stageIndex >= STAGES.length && data) {
      const qs = new URLSearchParams();
      qs.set("payload", JSON.stringify(data));
      router.replace(`/results?${qs.toString()}`);
    }
  }, [stageIndex, data, router]);

  return (
    <div className="flex min-h-[75vh] w-full flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative flex size-32 items-center justify-center rounded-3xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-indigo-400 shadow-2xl shadow-indigo-950/40"
      >
        {/* Radar Scanning Ring */}
        <div className="absolute inset-0 rounded-3xl border-2 border-indigo-500/40 animate-ping" />
        <Cpu className="size-14 animate-pulse" />
      </motion.div>

      <div className="mt-8 text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
          <Sparkles className="size-3.5" /> Sub-Second AI Triage Engine
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Analyzing Garment</h1>
        <p className="text-sm font-medium text-slate-500 max-w-sm mx-auto">
          {STAGES[Math.min(stageIndex, STAGES.length - 1)].title}
        </p>
      </div>

      <div className="mt-8 w-full max-w-md space-y-3 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl">
        {STAGES.map((stg, i) => {
          const Icon = stg.icon;
          const isDone = i < stageIndex;
          const isCurrent = i === stageIndex;
          return (
            <div
              key={stg.title}
              className={`flex items-center justify-between rounded-2xl p-3 text-xs font-semibold transition-colors ${
                isCurrent ? "bg-indigo-50 text-indigo-900 border border-indigo-200" : isDone ? "bg-slate-50 text-slate-700" : "text-slate-400 opacity-60"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`size-4 ${isCurrent ? "text-indigo-600 animate-spin" : isDone ? "text-emerald-600" : "text-slate-400"}`} />
                <span>{stg.title}</span>
              </div>
              {isDone && <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ProcessingPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-slate-600">Running AI Inspection Triage…</div>}>
      <ProcessingPageContent />
    </Suspense>
  );
}


