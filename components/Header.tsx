"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-white">
            En
          </span>
          <span className="font-display text-lg font-semibold text-slate-800">
            Home English
          </span>
          <span className="hidden text-sm text-slate-500 sm:inline">屋企學英文</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-4">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Home
          </Link>
          <Link
            href="/lessons"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Lessons
          </Link>
          <Link
            href="/resources"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            For Parents 家長
          </Link>
        </nav>
      </div>
    </header>
  );
}
