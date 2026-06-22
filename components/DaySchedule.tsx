"use client";

import { DayPlan, Activity } from "@/types/travel";

interface DayScheduleProps {
  dayPlan: DayPlan;
  editing: boolean;
  onUpdateActivity: (activityId: string, field: keyof Activity, value: string) => void;
  onDeleteActivity: (activityId: string) => void;
  onAddActivity: () => void;
}

export default function DaySchedule({
  dayPlan,
  editing,
  onUpdateActivity,
  onDeleteActivity,
  onAddActivity,
}: DayScheduleProps) {
  const formatDate = (date?: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("ko-KR", {
      month: "short",
      day: "numeric",
      weekday: "short",
    });
  };

  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-travel-600">
            Day {dayPlan.day}
          </span>
          <h3 className="text-lg font-bold text-slate-800">{dayPlan.title}</h3>
          {dayPlan.date && (
            <p className="text-sm text-slate-500">{formatDate(dayPlan.date)}</p>
          )}
        </div>
        {editing && (
          <button
            onClick={onAddActivity}
            className="rounded-lg border border-dashed border-travel-300 px-3 py-1.5 text-xs font-medium text-travel-600 transition hover:bg-travel-50"
          >
            + 활동 추가
          </button>
        )}
      </div>

      <div className="space-y-3">
        {dayPlan.activities.map((activity, index) => (
          <div
            key={activity.id}
            className="group relative rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-slate-200"
          >
            {editing ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="time"
                    value={activity.time}
                    onChange={(e) => onUpdateActivity(activity.id, "time", e.target.value)}
                    className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-sm outline-none focus:border-travel-500"
                  />
                  <input
                    type="text"
                    value={activity.title}
                    onChange={(e) => onUpdateActivity(activity.id, "title", e.target.value)}
                    placeholder="활동 제목"
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-1 text-sm outline-none focus:border-travel-500"
                  />
                  <button
                    onClick={() => onDeleteActivity(activity.id)}
                    className="rounded-lg px-2 py-1 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    title="삭제"
                  >
                    ✕
                  </button>
                </div>
                <input
                  type="text"
                  value={activity.description}
                  onChange={(e) => onUpdateActivity(activity.id, "description", e.target.value)}
                  placeholder="활동 설명"
                  className="w-full rounded-lg border border-slate-200 px-3 py-1 text-sm outline-none focus:border-travel-500"
                />
                <input
                  type="text"
                  value={activity.location || ""}
                  onChange={(e) => onUpdateActivity(activity.id, "location", e.target.value)}
                  placeholder="장소"
                  className="w-full rounded-lg border border-slate-200 px-3 py-1 text-sm outline-none focus:border-travel-500"
                />
              </div>
            ) : (
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-semibold text-travel-600">
                    {activity.time}
                  </span>
                  {index < dayPlan.activities.length - 1 && (
                    <div className="mt-1 w-px flex-1 bg-slate-200" />
                  )}
                </div>
                <div className="flex-1 pb-1">
                  <h4 className="font-medium text-slate-800">{activity.title}</h4>
                  <p className="mt-0.5 text-sm text-slate-500">{activity.description}</p>
                  {activity.location && (
                    <p className="mt-1 text-xs text-slate-400">📍 {activity.location}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {dayPlan.activities.length === 0 && (
          <p className="py-4 text-center text-sm text-slate-400">
            등록된 활동이 없습니다
          </p>
        )}
      </div>
    </div>
  );
}
