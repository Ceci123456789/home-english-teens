import Link from "next/link";

export default function ResourcesPage() {
  const tips = [
    {
      titleEn: "How teens learn new words",
      titleZh: "青少年點樣學生字",
      contentEn:
        "They remember better when words are in real sentences and when they use them (say or write) soon after. Short, frequent practice beats one long session.",
      contentZh:
        "用真實句子同埋學完即刻講或寫，會記得牢啲。短時間、多幾次好過一次搞好耐。",
    },
    {
      titleEn: "Correcting mistakes kindly",
      titleZh: "點樣溫和咁糾正",
      contentEn:
        "Don’t interrupt every error. Let them finish, then repeat the correct form once: “We say ‘I went’, not ‘I go’.” Praise what was right first.",
      contentZh:
        "唔好每句錯都打斷。等佢講完，再輕輕重複正確講法一次：「我哋講 I went，唔係 I go。」先讚佢講啱嘅部分。",
    },
    {
      titleEn: "Short daily routine",
      titleZh: "簡短每日習慣",
      contentEn:
        "10–15 minutes after dinner or before bed works for many families. Same time each day helps. If they’re tired, do half a lesson or just 2–3 vocabulary cards.",
      contentZh:
        "好多家庭會喺食完晚飯或瞓覺前做 10–15 分鐘。每日同一時間容易堅持。如果佢攰，做半課或者只做 2–3 張生字卡都得。",
    },
    {
      titleEn: "When they don’t want to",
      titleZh: "佢唔想做嘅時候",
      contentEn:
        "Keep it optional and low-pressure. Offer choices: “We can do 5 minutes or skip today.” Sometimes reading one paragraph together or playing an English song is enough.",
      contentZh:
        "保持自願、唔好逼。俾選擇：「做 5 分鐘定今日唔做？」有時一齊讀一段文或者播首英文歌已經夠。",
    },
    {
      titleEn: "Using Cantonese to support",
      titleZh: "用廣東話輔助",
      contentEn:
        "It’s fine to explain in Cantonese. Then repeat the English once and have them repeat. The goal is understanding and then practising the English form.",
      contentZh:
        "用廣東話解釋完全冇問題。解釋完用英文講一次，再等佢跟。目標係明咗之後練返英文。",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          For parents 家長專區
        </h1>
        <p className="mt-1 text-slate-600">
          Short guides to support your teen’s English at home. 幾段實用指引，幫你喺屋企支援仔女學英文。
        </p>
      </div>

      <div className="space-y-6">
        {tips.map((tip, i) => (
          <article
            key={i}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-semibold text-slate-800">
              {tip.titleEn}
            </h2>
            <p className="mt-1 text-slate-500">{tip.titleZh}</p>
            <p className="mt-3 text-slate-700">{tip.contentEn}</p>
            <p className="mt-2 text-slate-600">{tip.contentZh}</p>
          </article>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="font-display text-lg font-semibold text-slate-800">
          Quick links 快速連結
        </h2>
        <ul className="mt-3 space-y-2 text-slate-700">
          <li>
            <Link href="/lessons" className="font-medium text-primary-600 hover:underline">
              Lesson library 課程一覽
            </Link>
          </li>
          <li>
            <Link href="/" className="font-medium text-primary-600 hover:underline">
              Home 首頁
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
