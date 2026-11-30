import { ArrowUpRight } from "lucide-react";

export const NEW_APP_URL = "https://ppg-bss.vercel.app/generus";

/**
 * Full-screen layer shown above the whole app: the dashboard has moved
 * to a new address, so every page points visitors there.
 */
export function MovedNotice() {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="moved-notice-title"
      className="fixed inset-0 z-[1000000] flex items-center justify-center overflow-y-auto overscroll-contain bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-slate-900">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">
          Pemberitahuan
        </p>
        <h1
          id="moved-notice-title"
          className="mt-3 font-syne text-2xl font-black tracking-tight text-slate-900 dark:text-white"
        >
          Aplikasi sudah pindah alamat
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Dashboard Generus sekarang dapat diakses di alamat baru. Silakan
          gunakan tautan di bawah dan perbarui bookmark Anda.
        </p>
        <p className="mt-5 break-all rounded-xl bg-slate-100 px-4 py-3 font-mono text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100">
          {NEW_APP_URL.replace("https://", "")}
        </p>
        <a
          href={NEW_APP_URL}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Buka alamat baru
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
