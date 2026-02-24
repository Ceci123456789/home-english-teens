import Link from "next/link";
import { lessons, levelLabels } from "@/lib/lessons";

export default function HomePage() {
  const featured = lessons.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-1 text-sm font-medium uppercase tracking-wide text-primary-600">
          For Cantonese-speaking parents 講廣東話嘅家長
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Help your teen learn English at home
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          幫你嘅 12–18 歲仔女喺屋企學英文——簡單步驟，中英對照，唔使教學經驗。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">
            Ages 12–18
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
            約 10–20 分鐘一課
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-800">
            英文 + 廣東話指引
          </span>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/lessons"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-primary-700"
          >
            Browse lessons 睇全部課程
          </Link>
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Tips for parents 家長小貼士
          </Link>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-slate-800">
          Start with these lessons
        </h2>
        <p className="mt-1 text-slate-600">
          揀一課，跟住步驟同仔女一齊做；每課都有「你講咩」同「點教」嘅提示。
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-primary-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-900 group-hover:text-primary-700">
                  {lesson.titleEn}
                </h3>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {levelLabels[lesson.level].en}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500">{lesson.titleZh}</p>
              <p className="mt-2 text-sm text-slate-600">
                {lesson.mins} min · {lesson.theme}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link
            href="/lessons"
            className="text-sm font-medium text-primary-600 hover:underline"
          >
            View all lessons →
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="font-display text-lg font-semibold text-slate-800">
          How it works 點樣用
        </h2>
        <ul className="mt-4 space-y-3 text-slate-700">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              1
            </span>
            <span>
              <strong>Pick a lesson</strong> 揀一課 — by theme (daily life, opinions, reading, grammar) and level.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              2
            </span>
            <span>
              <strong>Follow the steps</strong> 跟步驟 — each step has what to say in English and 廣東話, plus tips.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              3
            </span>
            <span>
              <strong>Practise with the cards</strong> 用生字卡練習 — vocabulary with example sentences in both languages.
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
