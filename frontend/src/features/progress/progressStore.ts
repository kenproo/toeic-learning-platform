import {create} from 'zustand';
import {persist} from 'zustand/middleware';

type DailyMinutes = Record<string, number>;

interface ProgressState {
  dailyMinutes: DailyMinutes;
  sessions: number;
  recordSession: (minutes?: number) => void;
}

const dayKey = (date = new Date()) => {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      dailyMinutes: {},
      sessions: 0,
      recordSession: (minutes = 15) => set((state) => {
        const today = dayKey();
        return {
          sessions: state.sessions + 1,
          dailyMinutes: {...state.dailyMinutes, [today]: (state.dailyMinutes[today] ?? 0) + minutes},
        };
      }),
    }),
    {name: 'toeic-study-progress'},
  ),
);

export const getProgressStats = (dailyMinutes: DailyMinutes) => {
  const activeDays = Object.keys(dailyMinutes).filter((key) => dailyMinutes[key] > 0).sort();
  let currentStreak = 0;
  const cursor = new Date();
  if (!dailyMinutes[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  while (dailyMinutes[dayKey(cursor)] > 0) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  let longestStreak = 0;
  let run = 0;
  let previous: Date | undefined;
  activeDays.forEach((key) => {
    const date = new Date(`${key}T12:00:00`);
    const consecutive = previous && Math.round((date.getTime() - previous.getTime()) / 86_400_000) === 1;
    run = consecutive ? run + 1 : 1;
    longestStreak = Math.max(longestStreak, run);
    previous = date;
  });

  const week = Array.from({length: 7}, (_, offset) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - offset));
    const key = dayKey(date);
    return {
      key,
      label: new Intl.DateTimeFormat('vi-VN', {weekday: 'short'}).format(date).replace('Th ', 'T'),
      date: date.getDate(),
      minutes: dailyMinutes[key] ?? 0,
      isToday: key === dayKey(),
    };
  });

  return {
    currentStreak,
    longestStreak,
    totalMinutes: Object.values(dailyMinutes).reduce((sum, value) => sum + value, 0),
    activeDays: activeDays.length,
    todayMinutes: dailyMinutes[dayKey()] ?? 0,
    week,
  };
};
