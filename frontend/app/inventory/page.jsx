"use client";

import { useEffect, useState } from "react";
import { Package, RefreshCw, CheckCircle2, RotateCcw, ShieldAlert, ArrowRight, Sparkles, Box } from "lucide-react";
import api from "../../lib/api";
import Link from "next/link";

export default function InventoryBinsPage() {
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
        console.error("Failed to load inventory bins", err);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const restockBin = returnsList.filter((r) => r.status === "closed_won" || r.status === "operator_confirmed");
  const repairBin = returnsList.filter((r) => r.status === "vas_complete" || r.status === "ai_assessed");
  const unassigned = returnsList.filter((r) => r.status === "initialized");

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <section className="space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="size-3.5" /> Warehouse Micro-Hub Bins
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Inventory & Disposition Bins</h1>
        <p className="text-sm text-slate-500">Live staging zones for restock, repair, repackaging, and write-off routing.</p>
      </section>

      {/* Bin Status Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card border-emerald-200 bg-emerald-50/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">Restock Bin #A1</span>
            <CheckCircle2 className="size-5 text-emerald-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-emerald-950">{restockBin.length}</div>
          <p className="text-xs text-emerald-700 font-medium mt-1">Ready for primary distribution WMS sync</p>
        </div>

        <div className="card border-amber-200 bg-amber-50/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Repair Station #B3</span>
            <RotateCcw className="size-5 text-amber-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-amber-950">{repairBin.length}</div>
          <p className="text-xs text-amber-700 font-medium mt-1">Awaiting value-added seam/stain service</p>
        </div>

        <div className="card border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Intake Queue</span>
            <Box className="size-5 text-slate-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-950">{unassigned.length}</div>
          <p className="text-xs text-slate-600 font-medium mt-1">Awaiting camera triage</p>
        </div>
      </div>

      {/* Staged Items List */}
      <section className="card space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Package className="size-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Staged Micro-Hub Garment Items</h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">{returnsList.length} total items in micro-hub</span>
        </div>

        <div className="space-y-3">
          {returnsList.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 p-4 transition-all hover:bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white">
                  BIN
                </div>
                <div>
                  <div className="font-bold text-slate-900">{item.customer_id}</div>
                  <div className="text-xs text-slate-500">Order: {item.order_id || "ORD-2026"} • Value: ${item.value_estimate || 55}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  {item.status || "initialized"}
                </span>
                <Link href={`/inspect?returnId=${item.id}`} className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100">
                  Inspect &rarr;
                </Link>
              </div>
            </div>
          ))}

          {returnsList.length === 0 && !loading && (
            <div className="p-8 text-center text-xs font-semibold text-slate-400">
              No items staged in inventory bins yet. Start an inspection to stage garments.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
