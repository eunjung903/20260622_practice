# TripAI - AI 여행 일정 생성 웹 서비스

AI가 맞춤형 여행 일정을 생성하고, 수정할 수 있는 웹 서비스입니다.

## 주요 기능

- **AI 여행 일정 생성** — 목적지, 기간, 예산, 관심사 기반 맞춤 일정
- **일정 수정** — 활동 추가/삭제/편집
- **여행 개요** — 하이라이트, 팁, 예상 비용 요약

## 기술 스택

- Next.js 15 + React 19
- Tailwind CSS
- OpenAI API (선택)

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## OpenAI API 연동 (GPT-4o-mini)

1. [OpenAI API 키 발급](https://platform.openai.com/api-keys)
2. `.env.local` 파일에 키 입력:

```
OPENAI_API_KEY=sk-your-api-key-here
```

3. 개발 서버 재시작 (`npm run dev`)

API 키가 설정되면 GPT-4o-mini로 상세 여행 일정이 생성됩니다. 미설정 시 로컬 AI 엔진이 사용됩니다.
