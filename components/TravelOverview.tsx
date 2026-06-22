"use client";

import { TravelPlan } from "@/types/travel";

import { formatDateTime } from "@/lib/datetime";

interface TravelOverviewProps {
  plan: TravelPlan;
}

export default function TravelOverview({ plan }: TravelOverviewProps) {
  return (
    <div className="card">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-travel-600">여행 개요</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-800">
            {plan.destination}
          </h2>
        </div>
        <span className="rounded-full bg-travel-50 px-3 py-1 text-sm font-medium text-travel-700">
          {plan.days}일
        </span>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-500">기간</p>
          <p className="mt-0.5 text-sm font-medium text-slate-700">
            {formatDateTime(plan.startDate)} ~ {formatDateTime(plan.endDate)}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-500">예산</p>
          <p className="mt-0.5 text-sm font-medium text-slate-700">{plan.budget}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-500">예상 비용</p>
          <p className="mt-0.5 text-sm font-medium text-slate-700">
            {plan.overview.estimatedBudget}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-500">관심사</p>
          <p className="mt-0.5 text-sm font-medium text-slate-700">
            {plan.interests.length > 0 ? plan.interests.join(", ") : "전체"}
          </p>
        </div>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-slate-600">
        {plan.overview.summary}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">하이라이트</h3>
          <ul className="space-y-1.5">
            {plan.overview.highlights.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-travel-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">여행 팁</h3>
          <ul className="space-y-1.5">
            {plan.overview.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="mt-0.5 shrink-0 text-travel-500">💡</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
