import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "ARMS — Artefact Recovery Management System",
  description: "AI-Powered Reverse Logistics & Garment Triage Micro-Hub",
};

function NavigationHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-700 text-white shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-105">
            <span className="font-extrabold tracking-wider text-base">A</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-slate-900">ARMS</span>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-600">v1.0 AI</span>
            </div>
            <p className="text-[11px] font-medium text-slate-600 hidden sm:block">Artefact Recovery Micro-Hub</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600">
          <Link href="/" className="rounded-xl px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900">Dashboard</Link>
          <Link href="/inspect" className="rounded-xl px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900">Inspect</Link>
          <Link href="/camera" className="rounded-xl px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900">Camera Flow</Link>
          <Link href="/history" className="rounded-xl px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900">History</Link>
          <Link href="/inventory" className="rounded-xl px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900">Inventory Bins</Link>
          <Link href="/reports" className="rounded-xl px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900">Analytics</Link>
        </nav>

        <div className="flex items-center gap-2">
          
        </div>
      </div>
    </header>
  );
}

function MobileBottomNav() {
  return (
    <nav className="md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/90 backdrop-blur-xl px-4 py-2">
      <div className="grid grid-cols-5 text-center text-[11px] font-semibold text-slate-600">
        <Link href="/" className="flex flex-col items-center py-1 hover:text-indigo-600">
          <span>🏠</span> Home
        </Link>
        <Link href="/inspect" className="flex flex-col items-center py-1 hover:text-indigo-600">
          <span>🔍</span> Inspect
        </Link>
        <Link href="/camera" className="flex flex-col items-center py-1 hover:text-indigo-600">
          <span>📷</span> Camera
        </Link>
        <Link href="/history" className="flex flex-col items-center py-1 hover:text-indigo-600">
          <span>📋</span> History
        </Link>
        <Link href="/inventory" className="flex flex-col items-center py-1 hover:text-indigo-600">
          <span>📦</span> Bins
        </Link>
      </div>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-500 selection:text-white">
        <NavigationHeader />
        <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 md:pb-12 sm:px-6">{children}</main>
        <MobileBottomNav />
      </body>
    </html>
  );
}

