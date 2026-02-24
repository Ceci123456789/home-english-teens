import { notFound } from "next/navigation";
import Link from "next/link";
import { getLessonById, levelLabels } from "@/lib/lessons";
import { Flashcard } from "@/components/Flashcard";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getLessonById(id);
  if (!lesson) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/lessons"
          className="text-sm font-medium text-primary-600 hover:underline"
        >
          ← Back to lessons
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-800">
            {levelLabels[lesson.level].en} / {levelLabels[lesson.level].zh}
          </span>
          <span className="text-slate-500">{lesson.mins} min</span>
          <span className="text-slate-500">{lesson.theme}</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {lesson.titleEn}
        </h1>
        <p className="mt-1 text-slate-600">{lesson.titleZh}</p>
        <p className="mt-3 text-slate-700">
          <strong>Goal 目標：</strong> {lesson.outcomeEn}
        </p>
        <p className="mt-1 text-slate-600">{lesson.outcomeZh}</p>
        <p className="mt-2 text-sm text-slate-500">
          Materials 準備：{lesson.materialsEn} / {lesson.materialsZh}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-slate-800">
            Steps for parents 家長步驟（中英對照）
          </h2>
          <ul className="mt-4 space-y-5">
            {lesson.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                  {i + 1}
                </span>
                <div className="min-w-0 space-y-2">
                  <p className="font-medium text-slate-800">
                    {step.labelEn} · {step.labelZh}
                  </p>
                  <div className="rounded-lg bg-primary-50 p-3 text-sm text-primary-900">
                    <p className="font-medium">Say 你講：</p>
                    <p className="mt-1">{step.sayEn}</p>
                    <p className="mt-2 border-t border-primary-200 pt-2 text-primary-800">
                      {step.sayZh}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium">Tip 小貼士：</span> {step.tipEn} / {step.tipZh}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white shadow-lg">
            <h3 className="font-display font-semibold">
              Vocabulary 生字卡
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Practise with your teen. 同仔女一齊練。
            </p>
            <div className="mt-4">
              <Flashcard cards={lesson.cards} />
            </div>
          </div>
        </aside>
      </div>

      <p className="text-center text-sm text-slate-500">
        Keep sessions short and positive. 保持短時間、正面就好。
      </p>
    </div>
  );
}
