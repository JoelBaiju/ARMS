"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ScanLine,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Box,
  Zap,
} from "lucide-react";
import Link from "next/link";
import api from "../lib/api";

export default function HomePage() {
  const [returnsList, setReturnsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await api.getReturns();
        if (active) {
          const list = Array.isArray(data) ? data : data?.items || [];
          setReturnsList(list);
        }
      } catch (err) {
        console.error("Error fetching returns list", err);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const totalInspections = returnsList.length;
  const passedCount = returnsList.filter((r) => r.status === "closed_won" || r.status === "operator_confirmed").length;
  const flaggedCount = returnsList.filter((r) => r.status === "ai_assessed" || r.status === "initialized").length;

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Welcome Banner */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r p-6 sm:p-8 text-gray-300 shadow-xl shadow-slate-900/10"
      >
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-400 backdrop-blur-md">
            <Sparkles className="size-3.5 text-indigo-400" /> Automated Garment Recovery Micro-Hub
          </div>
         
          <p className="!text-3xs sm:text-sm !text-gray-800 leading-relaxed">
            High-velocity computer vision powered by YOLO11 and OpenCV. Triage returned garments in under 1 second, extract barcodes, detect fabric defects, and optimize Net Recovery Value.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link href="/inspect" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:bg-indigo-500 hover:scale-[1.02]">
              <Camera className="size-4" /> Start Inspection Triage <ArrowRight className="size-4" />
            </Link>
            <Link href="/camera" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20">
              <ScanLine className="size-4" /> Open Camera Scan
            </Link>
          </div>
        </div>

        {/* Ambient Decorative Graphic */}
        <div className="absolute -right-12 -top-12 size-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute right-20 -bottom-20 size-64 rounded-full bg-purple-500/15 blur-3xl" />
      </motion.section>

      {/* Live Operational Metrics */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Inspections</span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Box className="size-4" /></div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">{totalInspections}</div>
          <p className="mt-1 text-xs text-slate-500 font-medium">Garments processed today</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Passed / Restocked</span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 className="size-4" /></div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">{passedCount}</div>
          <p className="mt-1 text-xs text-emerald-600 font-medium">Ready for immediate resale</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Defect Flagged</span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><AlertTriangle className="size-4" /></div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">{flaggedCount}</div>
          <p className="mt-1 text-xs text-amber-600 font-medium">Routed for Repair / Repack</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Avg Triage Time</span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-purple-50 text-purple-600"><Zap className="size-4" /></div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-slate-900">482 ms</div>
          <p className="mt-1 text-xs text-purple-600 font-medium">&lt; 1.0s SRS Sub-second target</p>
        </motion.div>
      </section>

      {/* Recent Activity & Workflow Stream */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Returns List */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">Recent Garment Returns</h2>
              <p className="text-xs text-slate-500">Live feed of scanned returns in micro-hub</p>
            </div>
            <Link href="/history" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              View All History &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {returnsList.slice(0, 5).map((item) => (
              <div key={item.id} className="card hover:border-indigo-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm">
                      #{item.id.slice(0, 4)}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{item.customer_id}</div>
                      <div className="text-xs text-slate-500">Order: {item.order_id || "N/A"} • Est: ${item.value_estimate || 50}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "closed_won" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                    }`}>
                      {item.status === "closed_won" ? "Restocked" : "In Review"}
                    </span>
                    <Link href={`/review?returnId=${item.id}`} className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200">
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            {returnsList.length === 0 && !loading && (
              <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center">
                <p className="text-sm text-slate-500">No return sessions found yet.</p>
                <Link href="/inspect" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
                  <Camera className="size-4" /> Start your first inspection
                </Link>
              </div>
            )}
          </div>
        </section>

       
      </div>
    </div>
  );
}

