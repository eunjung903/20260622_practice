export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  location?: string;
}

export interface DayPlan {
  day: number;
  date?: string;
  title: string;
  activities: Activity[];
}

export interface TravelPlan {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  days: number;
  budget: string;
  interests: string[];
  overview: {
    summary: string;
    highlights: string[];
    tips: string[];
    estimatedBudget: string;
  };
  itinerary: DayPlan[];
  createdAt: string;
}

export interface GenerateRequest {
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  interests: string[];
  travelStyle?: string;
}
