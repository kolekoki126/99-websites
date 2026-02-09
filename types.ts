
export interface Player {
  id: string;
  name: string;
  position: string;
  college: string;
  jersey?: string;
  height?: string;
  weight?: string;
  team: 'East' | 'West';
  isCoach?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  category: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string; // Can be TBD
  time: string; // Can be TBD
  location?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  imageUrl: string;
}
