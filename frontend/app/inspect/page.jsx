"use client";

import { useState } from "react";
import { Camera, Loader2, Scan, ArrowRight, Sparkles, Tag, DollarSign, User, Package } from "lucide-react";
import api from "../../lib/api";
import { useRouter } from "next/navigation";

export default function InspectPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    customer_id: "CUST-9842",
    order_id: "ORD-2026-881A",
    value_estimate: "65",
  });
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);

  const autoFillBarcode = () => {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    setForm({
      customer_id: `CUST-${randomId}`,
      order_id: `ORD-2026-${randomId}`,
      value_estimate: "75",
    });
  };

  const createReturn = async (e) => {
    e.preventDefault();
    if (!form.customer_id.trim()) return;
    setCreating(true);
    setError(null);
    try {
      const payload = {
        customer_id: form.customer_id.trim(),
        order_id: form.order_id.trim() || undefined,
        value_estimate: form.value_estimate ? Number(form.value_estimate) : undefined,
      };
      const created = await api.createReturn(payload);
      router.push(`/review?returnId=${created.id}`);
    } catch (err) {
      setError(err.message || "Failed to initiate return session.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-12">
      <section className="space-y-1 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="size-3.5" /> Step 1 of 5: Return Registration
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Garment Return Setup</h1>
        <p className="text-sm text-slate-500">Scan product barcode or enter customer details to start camera triage.</p>
      </section>

      {/* Quick Auto-Scan Barcode Card */}
      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-indigo-900 to-slate-900 p-4 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
            <Scan className="size-5 text-indigo-300" />
          </div>
          <div>
            <div className="text-sm font-semibold">Simulate Edge Barcode Scan</div>
            <div className="text-xs text-indigo-200">Auto-populates SKU barcode & customer order ID</div>
          </div>
        </div>
        <button
          type="button"
          onClick={autoFillBarcode}
          className="rounded-xl bg-indigo-500 px-3.5 py-2 text-xs font-bold text-white shadow-md hover:bg-indigo-400"
        >
          Auto-Scan SKU
        </button>
      </div>

      <form onSubmit={createReturn} className="card space-y-5 shadow-xl">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              <span className="flex items-center gap-1.5"><User className="size-3.5 text-indigo-600" /> Customer ID / Account</span>
            </label>
            <input
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 text-sm font-semibold transition-all focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              placeholder="e.g. CUST-9842"
              value={form.customer_id}
              onChange={(e) => setForm({ ...form, customer_id: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              <span className="flex items-center gap-1.5"><Package className="size-3.5 text-indigo-600" /> Order / Waybill ID</span>
            </label>
            <input
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 text-sm font-semibold transition-all focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              placeholder="e.g. ORD-2026-881A"
              value={form.order_id}
              onChange={(e) => setForm({ ...form, order_id: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              <span className="flex items-center gap-1.5"><DollarSign className="size-3.5 text-indigo-600" /> Estimated Garment Value ($ / £)</span>
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 text-sm font-semibold transition-all focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                placeholder="55.00"
                type="number"
                value={form.value_estimate}
                onChange={(e) => setForm({ ...form, value_estimate: e.target.value })}
              />
            </div>

            {/* Quick Value Presets */}
            <div className="mt-2.5 flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Quick presets:</span>
              {["35", "65", "120"].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setForm({ ...form, value_estimate: val })}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    form.value_estimate === val ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" disabled={!form.customer_id.trim() || creating} className="btn-primary">
          {creating ? (
            <>
              <Loader2 className="mr-2 size-5 animate-spin" /> Creating Return Session...
            </>
          ) : (
            <>
              <Camera className="mr-2 size-5" /> Proceed to Camera Inspection <ArrowRight className="ml-2 size-5" />
            </>
          )}
        </button>

        {error && <p className="text-center text-sm font-medium text-red-600">{error}</p>}
      </form>
    </div>
  );
}

