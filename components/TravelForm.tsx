"use client";

import { useState } from "react";
import DestinationAutocomplete from "./DestinationAutocomplete";
import { getNowDatetimeLocal } from "@/lib/datetime";

interface TravelFormProps {
  onGenerate: (data: {
    destination: string;
    startDate: string;
    endDate: string;
    budget: string;
    interests: string[];
  }) => void;
  loading: boolean;
  loadingLabel?: string;
}

const INTEREST_OPTIONS = ["문화/역사", "음식/맛집", "자연/힐링", "쇼핑", "액티비티", "사진"];
const BUDGET_OPTIONS = [
  { value: "절약", label: "절약형" },
  { value: "보통", label: "보통" },
  { value: "럭셔리", label: "럭셔리" },
];

export default function TravelForm({ onGenerate, loading, loadingLabel = "AI 일정 생성 중..." }: TravelFormProps) {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("보통");
  const [interests, setInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ destination, startDate, endDate, budget, interests });
  };

  const minDatetime = getNowDatetimeLocal();

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">여행 정보 입력</h2>
        <p className="mt-1 text-sm text-slate-500">
          AI가 맞춤형 일정을 생성해 드립니다
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            목적지
          </label>
          <DestinationAutocomplete
            value={destination}
            onChange={setDestination}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              출발일 · 시간
            </label>
            <input
              type="datetime-local"
              value={startDate}
              min={minDatetime}
              onChange={(e) => setStartDate(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-travel-500 focus:ring-2 focus:ring-travel-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              귀국일 · 시간
            </label>
            <input
              type="datetime-local"
              value={endDate}
              min={startDate || minDatetime}
              onChange={(e) => setEndDate(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-travel-500 focus:ring-2 focus:ring-travel-100"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            예산
          </label>
          <div className="flex gap-2">
            {BUDGET_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setBudget(opt.value)}
                className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                  budget === opt.value
                    ? "border-travel-500 bg-travel-50 text-travel-700"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            관심사
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full border px-3 py-1.5 text-sm transition ${
                  interests.includes(interest)
                    ? "border-travel-500 bg-travel-50 text-travel-700"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-travel-600 py-3 text-sm font-semibold text-white transition hover:bg-travel-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {loadingLabel}
            </span>
          ) : (
            "AI 일정 생성하기"
          )}
        </button>
      </form>
    </div>
  );
}
