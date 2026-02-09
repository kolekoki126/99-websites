
import React from 'react';
import { Player, NewsItem, EventItem, TimelineEvent } from './types';

export const ROSTER_DATA: Player[] = [
  { id: '1', name: 'Jalen Thompson', position: 'QB', college: 'Florida State', jersey: '12', height: "6'4\"", weight: '220', team: 'East' },
  { id: '2', name: 'Marcus Avery', position: 'WR', college: 'Ohio State', jersey: '81', height: "6'1\"", weight: '195', team: 'East' },
  { id: '3', name: 'Tyler Reed', position: 'LB', college: 'Alabama', jersey: '44', height: "6'2\"", weight: '240', team: 'West' },
  { id: '4', name: 'David Chen', position: 'OL', college: 'Stanford', jersey: '72', height: "6'6\"", weight: '315', team: 'West' },
  { id: '5', name: 'Coach Smith', position: 'Head Coach', college: 'NFL Veteran', team: 'East', isCoach: true },
  { id: '6', name: 'Coach Johnson', position: 'Head Coach', college: 'NFL Veteran', team: 'West', isCoach: true },
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'n1',
    title: 'Top Draft Prospects Announced for 2025 Game',
    date: 'Oct 12, 2024',
    excerpt: 'The first wave of invitations has been sent to the nation’s premier seniors...',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop',
    category: 'Draft News'
  },
  {
    id: 'n2',
    title: 'How the Shrine Bowl Supports Shriners Children’s',
    date: 'Sep 28, 2024',
    excerpt: 'More than just a game: See how your ticket purchase directly impacts pediatric care...',
    imageUrl: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=800&auto=format&fit=crop',
    category: 'Mission'
  },
  {
    id: 'n3',
    title: 'New Host Venue Revealed for 2026',
    date: 'Sep 15, 2024',
    excerpt: 'The East-West Shrine Bowl is moving to a state-of-the-art facility next year...',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop',
    category: 'Game News'
  }
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'e1',
    title: "Shriners Children’s Media Day",
    description: "Join us as players interact with patients and the media for the first time.",
    date: "Jan 25, 2025",
    time: "10:00 AM",
    location: "Main Auditorium"
  },
  {
    id: 'e2',
    title: "Hall of Fame Banquet",
    description: "Honoring the legends of the game and our most impactful alumni.",
    date: "Jan 27, 2025",
    time: "6:00 PM",
    location: "Grand Ballroom"
  },
  {
    id: 'e3',
    title: "Fan Fest",
    description: "A free family-friendly event with games, food, and player meet-and-greets.",
    date: "Jan 30, 2025",
    time: "12:00 PM",
    location: "Stadium Plaza"
  },
  {
    id: 'e4',
    title: "Game Day Tickets",
    description: "The main event! The 100th East-West Shrine Bowl.",
    date: "Feb 1, 2025",
    time: "4:00 PM",
    location: "National Stadium"
  }
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: '1925',
    title: 'The Vision Begins',
    description: 'The first game was played on December 26, 1925, at San Francisco\'s Ewing Field. The event was conceived as a way to support the newly established Shriners Hospital for Crippled Children.',
    imageUrl: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=800&auto=format&fit=crop'
  },
  {
    year: '1942',
    title: 'The wartime Shift',
    description: 'During WWII, the game briefly moved to New Orleans to comply with West Coast military restrictions, demonstrating the commitment to the mission regardless of the location.',
    imageUrl: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop'
  },
  {
    year: '1970s',
    title: 'NFL Scout Destination',
    description: 'The game solidified its reputation as the primary scouting event for college seniors. Legends like Lawrence Taylor and Tom Brady would later showcase their skills on our field.',
    imageUrl: 'https://images.unsplash.com/photo-1552667466-07f704e107bd?q=80&w=800&auto=format&fit=crop'
  },
  {
    year: '2006',
    title: 'Modern Expansion',
    description: 'The game moved to Texas, embracing the deep football culture of the state and expanding its reach to a new generation of fans and donors.',
    imageUrl: 'https://images.unsplash.com/photo-1517147177326-b37599372b73?q=80&w=800&auto=format&fit=crop'
  },
  {
    year: '2022',
    title: 'Las Vegas Debut',
    description: 'The game was held at Allegiant Stadium in Las Vegas for the first time, bringing high-tech production and massive visibility to the Shriners Children’s mission.',
    imageUrl: 'https://images.unsplash.com/photo-1628126235206-5260b9ea6441?q=80&w=800&auto=format&fit=crop'
  },
  {
    year: '2025',
    title: 'Centennial Celebration',
    description: '100 years of football, 100 years of hope. The 100th edition celebrates a century of preparing professional careers while healing children.',
    imageUrl: 'https://images.unsplash.com/photo-1563384065344-b0d5925a7593?q=80&w=800&auto=format&fit=crop'
  }
];
