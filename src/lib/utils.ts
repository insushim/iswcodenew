import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function getXPForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

export function getLevelFromXP(totalXP: number): { level: number; currentXP: number; requiredXP: number } {
  let level = 1;
  let remainingXP = totalXP;

  while (remainingXP >= getXPForLevel(level)) {
    remainingXP -= getXPForLevel(level);
    level++;
  }

  return {
    level,
    currentXP: remainingXP,
    requiredXP: getXPForLevel(level),
  };
}

export function getGradeLabel(grade: number): string {
  if (grade <= 6) {
    return `초등학교 ${grade}학년`;
  } else if (grade <= 9) {
    return `중학교 ${grade - 6}학년`;
  } else {
    return `고등학교 ${grade - 9}학년`;
  }
}

export function getLevelName(level: number): string {
  const levels = [
    { min: 1, max: 10, name: '코딩 씨앗', emoji: '🌱' },
    { min: 11, max: 20, name: '코딩 새싹', emoji: '🌿' },
    { min: 21, max: 35, name: '코딩 나무', emoji: '🌳' },
    { min: 36, max: 50, name: '코딩 숲', emoji: '🌲' },
    { min: 51, max: 75, name: '코딩 산', emoji: '🏔️' },
    { min: 76, max: 100, name: '코딩 마스터', emoji: '⭐' },
    { min: 101, max: Infinity, name: '코딩 레전드', emoji: '👑' },
  ];

  const found = levels.find(l => level >= l.min && level <= l.max);
  return found ? `${found.emoji} ${found.name}` : '🌱 코딩 씨앗';
}
