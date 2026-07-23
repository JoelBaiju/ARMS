"use client";

import { useEffect, useState } from "react";
import { Clock3, ArrowRight, Sparkles, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import api from "../../lib/api";

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await api.getReturns();
        if (!active) return;
        const list = Array.isArray(data) ? data : data?.items || [];
        setItems(list);
      } catch {
        setItems([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      <section className="space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="size-3.5" /> Returns Audit Log
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Garment Triage History</h1>
        <p className="text-sm text-slate-500">Audit trail of scanned returns, AI triage condition results, and operator disposition decisions.</p>
      </section>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="card hover:border-indigo-200 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-800 text-xs font-bold text-white shadow-sm">
                  #{item.id.slice(0, 4)}
                </div>
                <div>
                  <div className="text-base font-bold text-slate-900">{item.customer_id}</div>
                  <div className="text-xs text-slate-500 font-medium">
                    Order: {item.order_id || "ORD-2026"} • Est. Value: ${item.value_estimate || 55.00}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  item.status === "closed_won" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}>
                  <Clock3 className="size-3.5" /> {item.status || "initialized"}
                </span>

                <Link
                  href={`/inspect?returnId=${item.id}`}
                  className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200"
                >
                  Inspect <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {!items.length && !loading && (
          <div className="card text-center p-8 border-dashed space-y-2">
            <div className="text-sm font-semibold text-slate-600">No inspection history records yet.</div>
            <p className="text-xs text-slate-400">Complete an inspection to record automated AI triage decisions.</p>
            <Link href="/inspect" className="inline-flex text-xs font-bold text-indigo-600 hover:text-indigo-700">
              Start new garment inspection &rarr;
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}


