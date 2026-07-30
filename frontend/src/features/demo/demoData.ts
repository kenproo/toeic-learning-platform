import type {CurrentUser} from '../auth/model/auth.types';

export const DEMO_USER: CurrentUser = {
  id: 'demo-learner',
  email: 'demo@toeicmaster.test',
  fullName: 'Nguyễn Minh Anh',
  roles: ['LEARNER'],
  permissions: ['exam:read', 'attempt:create', 'progress:read'],
};

const localDayKey = (date: Date) => {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
};

export function getDemoDailyMinutes() {
  const minutes = [35, 28, 0, 42, 25, 50, 32];
  return Object.fromEntries(minutes.map((value, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return [localDayKey(date), value];
  }));
}

export const DEMO_ANALYTICS = {
  sessions: 18,
  completedTests: 6,
  score: 685,
  scoreDelta: 35,
  accuracy: 78,
  skills: [
    {label: 'Listening', value: 84, tone: 'cyan'},
    {label: 'Reading', value: 72, tone: 'violet'},
    {label: 'Part 5 · Ngữ pháp', value: 64, tone: 'orange'},
  ],
};
