export interface Destination {
  name: string;
  region: string;
  country: string;
}

export const DESTINATIONS: Destination[] = [
  { name: "제주도", region: "제주", country: "대한민국" },
  { name: "서울", region: "수도권", country: "대한민국" },
  { name: "부산", region: "경상", country: "대한민국" },
  { name: "경주", region: "경상", country: "대한민국" },
  { name: "강릉", region: "강원", country: "대한민국" },
  { name: "전주", region: "전라", country: "대한민국" },
  { name: "여수", region: "전라", country: "대한민국" },
  { name: "속초", region: "강원", country: "대한민국" },
  { name: "오사카", region: "간사이", country: "일본" },
  { name: "도쿄", region: "간토", country: "일본" },
  { name: "교토", region: "간사이", country: "일본" },
  { name: "후쿠오카", region: "규슈", country: "일본" },
  { name: "삿포로", region: "홋카이도", country: "일본" },
  { name: "방콕", region: "중부", country: "태국" },
  { name: "푸켓", region: "남부", country: "태국" },
  { name: "치앙마이", region: "북부", country: "태국" },
  { name: "싱가포르", region: "싱가포르", country: "싱가포르" },
  { name: "다낭", region: "중부", country: "베트남" },
  { name: "하노이", region: "북부", country: "베트남" },
  { name: "호치민", region: "남부", country: "베트남" },
  { name: "타이베이", region: "북부", country: "대만" },
  { name: "홍콩", region: "홍콩", country: "중국" },
  { name: "상하이", region: "동부", country: "중국" },
  { name: "베이징", region: "북부", country: "중국" },
  { name: "파리", region: "일드프랑스", country: "프랑스" },
  { name: "런던", region: "잉글랜드", country: "영국" },
  { name: "로마", region: "라치오", country: "이탈리아" },
  { name: "바르셀로나", region: "카탈루냐", country: "스페인" },
  { name: "암스테르담", region: "노르트홀란트", country: "네덜란드" },
  { name: "취리히", region: "취리히", country: "스위스" },
  { name: "뉴욕", region: "뉴욕", country: "미국" },
  { name: "로스앤젤레스", region: "캘리포니아", country: "미국" },
  { name: "하와이", region: "하와이", country: "미국" },
  { name: "시드니", region: "뉴사우스웨일스", country: "호주" },
  { name: "멜버른", region: "빅토리아", country: "호주" },
  { name: "두바이", region: "두바이", country: "UAE" },
  { name: "발리", region: "발리", country: "인도네시아" },
  { name: "괌", region: "괌", country: "미국" },
  { name: "사이판", region: "북마리아나", country: "미국" },
];

export function searchDestinations(query: string, limit = 8): Destination[] {
  const q = query.trim().toLowerCase();
  if (!q) return DESTINATIONS.slice(0, limit);

  return DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q)
  ).slice(0, limit);
}
