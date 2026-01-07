import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
  increment,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import type { User, Course, Unit, Lesson, Progress, Achievement, UserAchievement } from '@/types';

// ==================== 사용자 서비스 ====================

export async function createUser(uid: string, data: Partial<User>) {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, {
    uid,
    email: data.email || '',
    displayName: data.displayName || '',
    nickname: data.nickname || `user_${uid.slice(0, 8)}`,
    photoURL: data.photoURL || '/images/avatars/default.png',
    role: 'student',
    grade: data.grade || 5,
    xp: 0,
    level: 1,
    coins: 100,
    gems: 10,
    streak: 0,
    lastActiveAt: serverTimestamp(),
    settings: {
      sound: true,
      music: true,
      theme: 'dark',
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function getUser(uid: string): Promise<User | null> {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  return snap.exists() ? (snap.data() as User) : null;
}

export async function updateUser(uid: string, data: Partial<User>) {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function addXP(uid: string, amount: number) {
  const userRef = doc(db, 'users', uid);
  const user = await getUser(uid);
  if (!user) return;

  let newXP = user.xp + amount;
  let newLevel = user.level;

  const getXPForLevel = (level: number) => Math.floor(100 * Math.pow(1.5, level - 1));
  while (newXP >= getXPForLevel(newLevel)) {
    newXP -= getXPForLevel(newLevel);
    newLevel++;
  }

  await updateDoc(userRef, {
    xp: newXP,
    level: newLevel,
    updatedAt: serverTimestamp(),
  });

  return { xp: newXP, level: newLevel, leveledUp: newLevel > user.level };
}

export async function addCoins(uid: string, amount: number) {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    coins: increment(amount),
    updatedAt: serverTimestamp(),
  });
}

export async function updateStreak(uid: string) {
  const user = await getUser(uid);
  if (!user) return;

  const today = new Date().toDateString();
  const lastActive = user.lastActiveAt?.toDate?.()?.toDateString?.();

  if (lastActive === today) return user.streak;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const newStreak = lastActive === yesterday.toDateString() ? user.streak + 1 : 1;

  await updateDoc(doc(db, 'users', uid), {
    streak: newStreak,
    lastActiveAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return newStreak;
}

// ==================== 코스 서비스 ====================

export async function getCourses(options?: {
  level?: number;
  gradeMin?: number;
  gradeMax?: number;
  type?: string;
}) {
  const q = query(
    collection(db, 'courses'),
    where('isPublished', '==', true),
    orderBy('order')
  );

  const snap = await getDocs(q);
  let courses = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Course[];

  if (options?.gradeMin || options?.gradeMax) {
    courses = courses.filter((c) => {
      const minOk = !options.gradeMin || c.gradeMax >= options.gradeMin;
      const maxOk = !options.gradeMax || c.gradeMin <= options.gradeMax;
      return minOk && maxOk;
    });
  }

  if (options?.level) {
    courses = courses.filter((c) => c.level === options.level);
  }

  return courses;
}

export async function getCourse(courseId: string): Promise<Course | null> {
  const snap = await getDoc(doc(db, 'courses', courseId));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Course) : null;
}

export async function getUnits(courseId: string) {
  const q = query(
    collection(db, 'courses', courseId, 'units'),
    orderBy('order')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Unit[];
}

export async function getLessons(courseId: string, unitId?: string) {
  let q;
  if (unitId) {
    q = query(
      collection(db, 'lessons'),
      where('courseId', '==', courseId),
      where('unitId', '==', unitId),
      orderBy('order')
    );
  } else {
    q = query(
      collection(db, 'lessons'),
      where('courseId', '==', courseId),
      orderBy('order')
    );
  }
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Lesson[];
}

export async function getLesson(lessonId: string): Promise<Lesson | null> {
  const snap = await getDoc(doc(db, 'lessons', lessonId));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Lesson) : null;
}

// ==================== 진도 서비스 ====================

export async function getProgress(userId: string, lessonId: string): Promise<Progress | null> {
  const progressId = `${userId}_${lessonId}`;
  const snap = await getDoc(doc(db, 'progress', progressId));
  return snap.exists() ? (snap.data() as Progress) : null;
}

export async function getUserProgress(userId: string, courseId?: string) {
  let q;
  if (courseId) {
    q = query(
      collection(db, 'progress'),
      where('userId', '==', userId),
      where('courseId', '==', courseId)
    );
  } else {
    q = query(collection(db, 'progress'), where('userId', '==', userId));
  }

  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data()) as Progress[];
}

export async function updateProgress(
  userId: string,
  lessonId: string,
  courseId: string,
  unitId: string,
  data: Partial<Progress>
) {
  const progressId = `${userId}_${lessonId}`;
  const progressRef = doc(db, 'progress', progressId);

  const existing = await getProgress(userId, lessonId);

  if (existing) {
    await updateDoc(progressRef, {
      ...data,
      attempts: increment(data.status === 'completed' ? 1 : 0),
      updatedAt: serverTimestamp(),
    });
  } else {
    await setDoc(progressRef, {
      id: progressId,
      userId,
      lessonId,
      courseId,
      unitId,
      status: 'in_progress',
      score: 0,
      attempts: 1,
      timeSpent: 0,
      hintsUsed: 0,
      startedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      ...data,
    });
  }
}

export async function completeLesson(
  userId: string,
  lesson: Lesson,
  score: number,
  hintsUsed: number
) {
  const batch = writeBatch(db);

  const progressId = `${userId}_${lesson.id}`;
  batch.update(doc(db, 'progress', progressId), {
    status: score >= 80 ? 'mastered' : 'completed',
    score,
    hintsUsed,
    completedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const hintPenalty = hintsUsed * 5;
  const xpMultiplier = Math.max(0.6, (score - hintPenalty) / 100);
  const earnedXP = Math.floor(lesson.xpReward * xpMultiplier);
  const earnedCoins = Math.floor(lesson.coinReward * xpMultiplier);

  batch.update(doc(db, 'users', userId), {
    xp: increment(earnedXP),
    coins: increment(earnedCoins),
    updatedAt: serverTimestamp(),
  });

  await batch.commit();
  await addXP(userId, 0);
  await checkAchievements(userId);

  return { earnedXP, earnedCoins };
}

// ==================== 업적 서비스 ====================

export async function getAchievements() {
  const snap = await getDocs(collection(db, 'achievements'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Achievement[];
}

export async function getUserAchievements(userId: string) {
  const q = query(
    collection(db, 'userAchievements'),
    where('userId', '==', userId)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data()) as UserAchievement[];
}

export async function checkAchievements(userId: string) {
  const user = await getUser(userId);
  if (!user) return [];

  const [achievements, userAchievements, progress] = await Promise.all([
    getAchievements(),
    getUserAchievements(userId),
    getUserProgress(userId),
  ]);

  const unlockedIds = new Set(userAchievements.map((ua) => ua.achievementId));
  const newAchievements: Achievement[] = [];

  const completedLessons = progress.filter(
    (p) => p.status === 'completed' || p.status === 'mastered'
  ).length;
  const perfectScores = progress.filter((p) => p.score === 100).length;

  for (const achievement of achievements) {
    if (unlockedIds.has(achievement.id)) continue;

    let earned = false;

    switch (achievement.condition.type) {
      case 'lessons_completed':
        earned = completedLessons >= achievement.condition.value;
        break;
      case 'streak':
        earned = user.streak >= achievement.condition.value;
        break;
      case 'perfect_scores':
        earned = perfectScores >= achievement.condition.value;
        break;
      case 'level':
        earned = user.level >= achievement.condition.value;
        break;
    }

    if (earned) {
      const uaId = `${userId}_${achievement.id}`;
      await setDoc(doc(db, 'userAchievements', uaId), {
        id: uaId,
        userId,
        achievementId: achievement.id,
        unlockedAt: serverTimestamp(),
      });

      await updateDoc(doc(db, 'users', userId), {
        xp: increment(achievement.xpReward),
        coins: increment(achievement.coinReward),
        gems: increment(achievement.gemReward || 0),
      });

      newAchievements.push(achievement);
    }
  }

  return newAchievements;
}

// ==================== 리더보드 ====================

export async function getLeaderboard(limitCount = 10) {
  const q = query(
    collection(db, 'users'),
    where('role', '==', 'student'),
    orderBy('xp', 'desc'),
    limit(limitCount)
  );

  const snap = await getDocs(q);
  return snap.docs.map((d, index) => ({
    rank: index + 1,
    ...d.data(),
  }));
}
