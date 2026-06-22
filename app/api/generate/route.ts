import { NextRequest, NextResponse } from "next/server";
import { generateTravelPlan } from "@/lib/travel-generator";
import { generateWithOpenAI, isOpenAIConfigured } from "@/lib/openai";
import { GenerateRequest } from "@/types/travel";

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.destination || !body.startDate || !body.endDate) {
      return NextResponse.json(
        { error: "목적지, 시작일, 종료일은 필수입니다." },
        { status: 400 }
      );
    }

    if (isOpenAIConfigured()) {
      const { plan, error } = await generateWithOpenAI(body);

      if (plan) {
        return NextResponse.json({ plan, source: "openai", model: "gpt-4o-mini" });
      }

      console.warn("[generate] OpenAI failed, falling back to local:", error);
    }

    const plan = generateTravelPlan(body);
    return NextResponse.json({
      plan,
      source: "local",
      message: isOpenAIConfigured()
        ? "OpenAI 호출 실패로 로컬 엔진을 사용했습니다."
        : "OPENAI_API_KEY 미설정 — .env.local에 키를 추가하면 GPT-4o-mini를 사용합니다.",
    });
  } catch {
    return NextResponse.json(
      { error: "일정 생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
