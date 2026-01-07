import { Timestamp } from 'firebase/firestore';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  nickname: string;
  photoURL: string;
  role: 'student' | 'teacher' | 'admin';
  grade: number;
  school?: string;
  xp: number;
  level: number;
  coins: number;
  gems: number;
  streak: number;
  lastActiveAt: Timestamp;
  settings: {
    sound: boolean;
    music: boolean;
    theme: 'light' | 'dark';
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: 1 | 2 | 3 | 4 | 5;
  gradeMin: number;
  gradeMax: number;
  difficulty: 'beginner' | 'elementary' | 'intermediate' | 'advanced' | 'expert';
  type: 'block' | 'text' | 'web' | 'vibe' | 'project';
  language: 'scratch' | 'entry' | 'python' | 'javascript' | 'html' | 'natural';
  order: number;
  unitCount: number;
  lessonCount: number;
  isPublished: boolean;
  isPremium: boolean;
  totalXP: number;
  estimatedHours: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Unit {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessonCount: number;
}

export interface Lesson {
  id: string;
  unitId: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  type: 'video' | 'reading' | 'interactive' | 'coding' | 'quiz' |
        'project' | 'puzzle' | 'game' | 'debug' | 'hybrid' | 'vibe';
  content: {
    instruction?: string;
    video?: string;
    steps?: { title: string; content: string; code?: string }[];
  };
  starterCode?: string;
  solutionCode?: string;
  language?: string;
  testCases?: {
    input: string;
    expected: string;
    hidden: boolean;
  }[];
  blockConfig?: {
    availableBlocks: string[];
    maxBlocks?: number;
    toolbox?: unknown;
  };
  hints: {
    content: string;
    cost: number;
  }[];
  xpReward: number;
  coinReward: number;
  estimatedMinutes: number;
}

export interface Progress {
  id: string;
  userId: string;
  courseId: string;
  unitId: string;
  lessonId: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'mastered';
  score: number;
  attempts: number;
  timeSpent: number;
  hintsUsed: number;
  savedCode?: string;
  savedBlockXml?: string;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  updatedAt: Timestamp;
}

export interface Achievement {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  condition: {
    type: string;
    value: number;
  };
  xpReward: number;
  coinReward: number;
  gemReward: number;
}

export interface UserAchievement {
  id: string;
  odUserId: string;
  achievementId: string;
  unlockedAt: Timestamp;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  thumbnail?: string;
  type: 'block' | 'python' | 'javascript' | 'web' | 'game';
  code: string;
  blockXml?: string;
  assets?: string[];
  isPublic: boolean;
  isFeatured: boolean;
  views: number;
  likes: number;
  remixes: number;
  originalId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
