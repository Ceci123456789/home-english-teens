"use client";

import { useState } from "react";
import Link from "next/link";
import { lessons, levelLabels, type Level } from "@/lib/lessons";

export default function LessonsPage() {
  const [level, setLevel] = useState<Level | "all">("all");
  const filtered =
    level === "all" ? lessons : lessons.filter((l) => l.level === level);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Lesson library 課程一覽
        </h1>
        <p className="mt-1 text-slate-600">
          Filter by level. Each lesson has step-by-step parent scripts in English and 廣東話.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.keys(levelLabels) as (Level | "all")[]).map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              level === l
                ? "bg-primary-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {levelLabels[l].en}
            <span className="ml-1 text-slate-500">/ {levelLabels[l].zh}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lesson) => (
          <Link
            key={lesson.id}
            href={`/lessons/${lesson.id}`}
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary-200 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold text-slate-900 group-hover:text-primary-700">
                {lesson.titleEn}
              </h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {levelLabels[lesson.level].en}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">{lesson.titleZh}</p>
            <p className="mt-2 text-sm text-slate-600">
              {lesson.mins} min · {lesson.theme} / {lesson.themeZh}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {lesson.focus} · Age {lesson.age}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
