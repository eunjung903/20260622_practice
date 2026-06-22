import { GenerateRequest, TravelPlan } from "@/types/travel";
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

const ACTIVITY_TEMPLATES: Record<string, { morning: string[]; afternoon: string[]; evening: string[] }> = {
  default: {
    morning: ["현지 카페에서 아침 식사", "주요 관광지 탐방", "현지 시장 둘러보기"],
    afternoon: ["박물관 또는 미술관 방문", "현지 맛집에서 점심", "도보 투어"],
    evening: ["일몰 명소 방문", "현지 레스토랑에서 저녁", "야경 산책"],
  },
  culture: {
    morning: ["역사 유적지 탐방", "전통 시장 구경", "현지 문화 체험"],
    afternoon: ["박물관 투어", "전통 공예 체험", "역사 거리 산책"],
    evening: ["전통 공연 관람", "현지 특색 음식 체험", "야간 문화 행사"],
  },
  food: {
    morning: ["현지 브런치 카페", "전통 시장 미식 투어", "현지 베이커리 탐방"],
    afternoon: ["유명 맛집 점심", "쿠킹 클래스", "디저트 카페 투어"],
    evening: ["미슐랭 레스토랑", "야시장 투어", "현지 주류 체험"],
  },
  nature: {
    morning: ["일출 명소 방문", "국립공원 하이킹", "자연 보호구역 탐방"],
    afternoon: ["해변 또는 호수 산책", "자연 사진 촬영", "피크닉"],
    evening: ["일몰 포인트", "야간 별 관측", "자연 속 휴식"],
  },
  shopping: {
    morning: ["대형 쇼핑몰 탐방", "현지 브랜드 매장", "아울렛 쇼핑"],
    afternoon: ["플리마켓 구경", "기념품 샵", "로컬 부티크"],
    evening: ["야간 시장", "면세점 쇼핑", "기념품 정리"],
  },
};

function pickTemplate(interests: string[]): typeof ACTIVITY_TEMPLATES.default {
  if (interests.some((i) => i.includes("음식") || i.includes("맛"))) return ACTIVITY_TEMPLATES.food;
  if (interests.some((i) => i.includes("문화") || i.includes("역사"))) return ACTIVITY_TEMPLATES.culture;
  if (interests.some((i) => i.includes("자연") || i.includes("힐링"))) return ACTIVITY_TEMPLATES.nature;
  if (interests.some((i) => i.includes("쇼핑"))) return ACTIVITY_TEMPLATES.shopping;
  return ACTIVITY_TEMPLATES.default;
}

function buildDayPlan(
  day: number,
  destination: string,
  date: string,
  template: typeof ACTIVITY_TEMPLATES.default,
  isFirst: boolean,
  isLast: boolean
) {
  const dayTitles = isFirst
    ? ["도착 & 첫인상", "여행 시작"]
    : isLast
    ? ["마무리 & 추억", "작별"]
    : [`${day}일차 탐험`, `${destination} 핵심 코스`];

  const activities = [];

  if (isFirst) {
    activities.push({
      id: generateId(),
      time: "14:00",
      title: `${destination} 도착`,
      description: "공항/역 도착 후 숙소 체크인 및 휴식",
      location: destination,
    });
    activities.push({
      id: generateId(),
      time: "17:00",
      title: "주변 둘러보기",
      description: "숙소 주변 지역 탐방 및 저녁 식사",
      location: `${destination} 시내`,
    });
  } else if (isLast) {
    activities.push({
      id: generateId(),
      time: "09:00",
      title: "마지막 아침",
      description: "여유로운 아침 식사 및 기념품 쇼핑",
      location: destination,
    });
    activities.push({
      id: generateId(),
      time: "14:00",
      title: "출발 준비",
      description: "숙소 체크아웃 및 공항/역 이동",
      location: destination,
    });
  } else {
    activities.push({
      id: generateId(),
      time: "09:00",
      title: template.morning[day % template.morning.length],
      description: `${destination}의 대표 명소를 방문합니다`,
      location: `${destination} 중심가`,
    });
    activities.push({
      id: generateId(),
      time: "13:00",
      title: template.afternoon[(day + 1) % template.afternoon.length],
      description: "현지 분위기를 느끼며 점심과 함께 즐깁니다",
      location: `${destination}`,
    });
    activities.push({
      id: generateId(),
      time: "18:00",
      title: template.evening[(day + 2) % template.evening.length],
      description: "하루를 마무리하며 특별한 경험을 합니다",
      location: `${destination}`,
    });
  }

  return {
    day,
    date,
    title: dayTitles[day % dayTitles.length],
    activities,
  };
}

export function generateTravelPlan(request: GenerateRequest): TravelPlan {
  const days = getDaysBetween(request.startDate, request.endDate);
  const template = pickTemplate(request.interests);

  const itinerary = Array.from({ length: days }, (_, i) => {
    const dayNum = i + 1;
    const date = addDays(request.startDate, i);
    return buildDayPlan(
      dayNum,
      request.destination,
      date,
      template,
      i === 0,
      i === days - 1
    );
  });

  const interestText = request.interests.length > 0 ? request.interests.join(", ") : "다양한 체험";

  return {
    id: generateId(),
    destination: request.destination,
    startDate: request.startDate,
    endDate: request.endDate,
    days,
    budget: request.budget,
    interests: request.interests,
    overview: {
      summary: `${request.destination} ${days}일 여행 일정입니다. ${interestText}을(를) 중심으로 현지의 매력을 만끽할 수 있는 코스로 구성했습니다.`,
      highlights: [
        `${request.destination} 대표 명소 탐방`,
        `현지 ${request.interests[0] || "문화"} 체험`,
        "현지 맛집 & 카페 투어",
        days >= 3 ? "여유로운 일정으로 깊이 있는 탐방" : "압축된 핵심 코스",
      ],
      tips: [
        "현지 교통카드 미리 준비하기",
        "인기 맛집은 예약 또는 이른 시간 방문 추천",
        "날씨에 맞는 옷차림 준비",
        request.budget === "절약" ? "현지 시장과 편의점 활용으로 비용 절감" : "현지 특색 있는 경험에 투자하기",
      ],
      estimatedBudget:
        request.budget === "절약"
          ? `약 ${days * 8}~${days * 12}만원`
          : request.budget === "럭셔리"
          ? `약 ${days * 25}~${days * 40}만원`
          : `약 ${days * 15}~${days * 25}만원`,
    },
    itinerary,
    createdAt: new Date().toISOString(),
  };
}
