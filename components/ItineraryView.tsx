"use client";

import { useState } from "react";
import { TravelPlan, Activity } from "@/types/travel";
import TravelOverview from "./TravelOverview";
import DaySchedule from "./DaySchedule";

interface ItineraryViewProps {
  plan: TravelPlan;
  onUpdatePlan: (plan: TravelPlan) => void;
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export default function ItineraryView({ plan, onUpdatePlan }: ItineraryViewProps) {
  const [editing, setEditing] = useState(false);
  const [localPlan, setLocalPlan] = useState(plan);

  const handleUpdateActivity = (
    dayIndex: number,
    activityId: string,
    field: keyof Activity,
    value: string
  ) => {
    setLocalPlan((prev) => {
      const updated = { ...prev };
      updated.itinerary = prev.itinerary.map((day, i) => {
        if (i !== dayIndex) return day;
        return {
          ...day,
          activities: day.activities.map((act) =>
            act.id === activityId ? { ...act, [field]: value } : act
          ),
        };
      });
      return updated;
    });
  };

  const handleDeleteActivity = (dayIndex: number, activityId: string) => {
    setLocalPlan((prev) => {
      const updated = { ...prev };
      updated.itinerary = prev.itinerary.map((day, i) => {
        if (i !== dayIndex) return day;
        return {
          ...day,
          activities: day.activities.filter((act) => act.id !== activityId),
        };
      });
      return updated;
    });
  };

  const handleAddActivity = (dayIndex: number) => {
    setLocalPlan((prev) => {
      const updated = { ...prev };
      updated.itinerary = prev.itinerary.map((day, i) => {
        if (i !== dayIndex) return day;
        const newActivity: Activity = {
          id: generateId(),
          time: "12:00",
          title: "새 활동",
          description: "활동 설명을 입력하세요",
          location: "",
        };
        return {
          ...day,
          activities: [...day.activities, newActivity],
        };
      });
      return updated;
    });
  };

  const handleSave = () => {
    onUpdatePlan(localPlan);
    setEditing(false);
  };

  const handleCancel = () => {
    setLocalPlan(plan);
    setEditing(false);
  };

  return (
    <div className="space-y-6">
      <TravelOverview plan={localPlan} />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">일별 일정</h2>
        <div className="flex gap-2">
          {editing ? (
            <>
              <button
                onClick={handleCancel}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                취소
              </button>
              <button
                onClick={handleSave}
                className="rounded-xl bg-travel-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-travel-700"
              >
                저장
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="rounded-xl border border-travel-200 bg-travel-50 px-4 py-2 text-sm font-medium text-travel-700 transition hover:bg-travel-100"
            >
              일정 수정
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4">
        {localPlan.itinerary.map((dayPlan, index) => (
          <DaySchedule
            key={dayPlan.day}
            dayPlan={dayPlan}
            editing={editing}
            onUpdateActivity={(id, field, value) =>
              handleUpdateActivity(index, id, field, value)
            }
            onDeleteActivity={(id) => handleDeleteActivity(index, id)}
            onAddActivity={() => handleAddActivity(index)}
          />
        ))}
      </div>
    </div>
  );
}
