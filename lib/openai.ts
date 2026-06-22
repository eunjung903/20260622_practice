import OpenAI from "openai";
import { GenerateRequest, TravelPlan, Activity, DayPlan } from "@/types/travel";
import { toDatePart } from "@/lib/datetime";

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

function getDaysBetween(start: string, end: string): number {
  const startDate = new Date(toDatePart(start));
  const endDate = new Date(toDatePart(end));
  const diff = endDate.getTime() - startDate.getTime();
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1);
}

function addDays(dateStr: string, days: number): string {
  const date = new Date(toDatePart(dateStr));
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

export function isOpenAIConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY?.trim());
}

function buildDateList(startDate: string, days: number): string[] {
  return Array.from({ length: days }, (_, i) => addDays(startDate, i));
}

interface AIResponse {
  overview: {
    summary: string;
    highlights: string[];
    tips: string[];
    estimatedBudget: string;
  };
  itinerary: {
    day: number;
    date: string;
    title: string;
    activities: Omit<Activity, "id">[];
  }[];
}

function validateAndNormalize(
  content: AIResponse,
  request: GenerateRequest,
  days: number,
  dates: string[]
): TravelPlan {
  const itinerary: DayPlan[] = dates.map((date, index) => {
    const dayNum = index + 1;
    const aiDay = content.itinerary?.find((d) => d.day === dayNum);

    if (aiDay?.activities?.length) {
      return {
        day: dayNum,
        date: aiDay.date || date,
        title: aiDay.title || `${dayNum}일차`,
        activities: aiDay.activities.map((act) => ({
          id: generateId(),
          time: act.time || "10:00",
          title: act.title || "활동",
          description: act.description || "",
          location: act.location,
        })),
      };
    }

    return {
      day: dayNum,
      date,
      title: `${dayNum}일차`,
      activities: [
        {
          id: generateId(),
          time: "10:00",
          title: `${request.destination} 탐방`,
          description: "AI가 생성한 기본 일정입니다.",
          location: request.destination,
        },
      ],
    };
  });

  return {
    id: generateId(),
    destination: request.destination,
    startDate: request.startDate,
    endDate: request.endDate,
    days,
    budget: request.budget,
    interests: request.interests,
    overview: {
      summary: content.overview?.summary || `${request.destination} ${days}일 여행 일정입니다.`,
      highlights: content.overview?.highlights?.length
        ? content.overview.highlights
        : [`${request.destination} 핵심 명소`, "현지 맛집", "문화 체험"],
      tips: content.overview?.tips?.length
        ? content.overview.tips
        : ["교통카드 준비", "인기 맛집 예약", "편한 신발 착용"],
      estimatedBudget: content.overview?.estimatedBudget || "예산에 따라 다름",
    },
    itinerary,
    createdAt: new Date().toISOString(),
  };
}

export async function generateWithOpenAI(
  request: GenerateRequest
): Promise<{ plan: TravelPlan | null; error?: string }> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return { plan: null, error: "OPENAI_API_KEY가 설정되지 않았습니다." };
  }

  const days = getDaysBetween(request.startDate, request.endDate);
  const dates = buildDateList(request.startDate, days);
  const interestText = request.interests.length > 0 ? request.interests.join(", ") : "다양한 체험";

  const systemPrompt = `당신은 10년 경력의 전문 여행 플래너입니다.
한국어로 구체적이고 실용적인 여행 일정을 JSON 형식으로 작성합니다.
실제 존재하는 장소명, 맛집, 관광지를 포함하고, 이동 시간과 현실적인 일정을 고려합니다.
반드시 요청된 일수만큼 itinerary 배열을 생성해야 합니다.`;

  const userPrompt = `다음 조건에 맞는 ${days}일 여행 일정을 JSON으로 생성해주세요.

목적지: ${request.destination}
출발: ${request.startDate}
귀국: ${request.endDate}
기간: 총 ${days}일
예산 수준: ${request.budget}
관심사: ${interestText}

일별 날짜:
${dates.map((d, i) => `- Day ${i + 1}: ${d}`).join("\n")}

규칙:
- 정확히 ${days}일치 itinerary를 생성
- 각 날 3~5개 활동 (시간, 제목, 설명, 장소 포함)
- 1일차: 도착 및 체크인 고려 / 마지막 날: 체크아웃 및 출발 고려
- 예산 수준(${request.budget})에 맞는 장소 추천
- 관심사(${interestText})를 반영한 코스 구성

JSON 형식:
{
  "overview": {
    "summary": "여행 개요 2-3문장",
    "highlights": ["하이라이트1", "하이라이트2", "하이라이트3", "하이라이트4"],
    "tips": ["실용 팁1", "팁2", "팁3", "팁4"],
    "estimatedBudget": "1인 기준 예상 비용 (항공/숙박 제외 또는 포함 명시)"
  },
  "itinerary": [
    {
      "day": 1,
      "date": "${dates[0]}",
      "title": "1일차 테마",
      "activities": [
        { "time": "09:00", "title": "활동명", "description": "상세 설명", "location": "구체적 장소명" }
      ]
    }
  ]
}`;

  try {
    const client = new OpenAI({ apiKey });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) {
      return { plan: null, error: "OpenAI 응답이 비어 있습니다." };
    }

    const content = JSON.parse(raw) as AIResponse;
    const plan = validateAndNormalize(content, request, days, dates);

    return { plan };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "OpenAI API 호출 중 오류가 발생했습니다.";
    console.error("[OpenAI]", message);
    return { plan: null, error: message };
  }
}
