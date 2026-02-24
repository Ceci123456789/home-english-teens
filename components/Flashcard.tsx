"use client";

import { useState } from "react";
import type { VocabCard } from "@/lib/lessons";

export function Flashcard({ cards }: { cards: VocabCard[] }) {
  const [index, setIndex] = useState(0);
  if (!cards.length) return null;

  const card = cards[index];
  const prev = () => setIndex((i) => (i - 1 + cards.length) % cards.length);
  const next = () => setIndex((i) => (i + 1) % cards.length);

  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-slate-800 p-4 text-center">
        <p className="text-2xl font-bold text-white">{card.word}</p>
        <p className="mt-2 text-sm text-slate-300">{card.exampleEn}</p>
        <p className="mt-1 text-sm text-slate-400">{card.exampleZh}</p>
        {(card.noteEn || card.noteZh) && (
          <p className="mt-2 text-xs text-amber-300">
            {card.noteEn}
            {card.noteEn && card.noteZh && " · "}
            {card.noteZh}
          </p>
        )}
      </div>
      <p className="text-center text-xs text-slate-400">
        Card {index + 1} of {cards.length}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={prev}
          className="flex-1 rounded-lg border border-slate-600 bg-slate-800 py-2 text-sm text-white transition hover:bg-slate-700"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={next}
          className="flex-1 rounded-lg bg-primary-600 py-2 text-sm font-medium text-white transition hover:bg-primary-500"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
