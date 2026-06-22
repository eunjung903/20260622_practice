"use client";

import { useState, useEffect } from "react";
import { TravelPlan } from "@/types/travel";
import TravelForm from "@/components/TravelForm";
import ItineraryView from "@/components/ItineraryView";

export default function HomePage() {
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"openai" | "local" | null>(null);
  const [openaiReady, setOpenaiReady] = useState(false);
  const [apiMessage, setApiMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => res.json())
      .then((data) => setOpenaiReady(data.openaiConfigured))
      .catch(() => setOpenaiReady(false));
  }, []);

  const handleGenerate = async (data: {
    destination: string;
    startDate: string;
    endDate: string;
    budget: string;
    interests: string[];
  }) => {
    setLoading(true);
    setError(null);
    setApiMessage(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "일정 생성에 실패했습니다.");
      }

      const result = await res.json();
      setPlan(result.plan);
      setSource(result.source);
      if (result.message) setApiMessage(result.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setSource(null);
    setError(null);
    setApiMessage(null);
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-travel-600 text-lg text-white">
              ✈
            </span>
            <div>
              <h1 className="text-lg font-bold text-slate-800">TripAI</h1>
              <p className="text-xs text-slate-500">AI 여행 일정 생성</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                openaiReady
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {openaiReady ? "GPT-4o-mini 연결됨" : "GPT-4o-mini 미연결"}
            </span>
            {plan && (
              <button
                onClick={handleReset}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                새 일정 만들기
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        {!plan ? (
          <div className="mx-auto max-w-lg">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-slate-800">
                어디로 떠나시나요?
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                목적지와 여행 스타일을 입력하면 AI가 맞춤 일정을 만들어 드립니다
              </p>
            </div>

            <TravelForm
              onGenerate={handleGenerate}
              loading={loading}
              loadingLabel={openaiReady ? "GPT-4o-mini로 일정 생성 중..." : "AI 일정 생성 중..."}
            />

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>
        ) : (
          <div>
            {source === "openai" && (
              <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                GPT-4o-mini가 생성한 맞춤형 여행 일정입니다.
              </div>
            )}
            {source === "local" && (
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                {apiMessage ||
                  "로컬 AI 엔진으로 일정을 생성했습니다. .env.local에 OPENAI_API_KEY를 추가하면 GPT-4o-mini를 사용할 수 있습니다."}
              </div>
            )}
            <ItineraryView plan={plan} onUpdatePlan={setPlan} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-100 py-6 text-center text-xs text-slate-400">
        TripAI &copy; 2026 — AI 기반 여행 일정 생성 서비스
      </footer>
    </div>
  );
}
