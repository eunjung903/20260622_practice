import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TripAI - AI 여행 일정 생성",
  description: "AI가 만들어주는 맞춤형 여행 일정",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
