import {
  BarChart3,
  BookOpen,
  BookOpenCheck,
  Headphones,
  Home,
  Target,
  Trophy,
  type LucideIcon,
} from 'lucide-react';

export interface NavigationItem {
  to: string;
  label: string;
  description: string;
  keywords: string;
  icon: LucideIcon;
  end?: boolean;
  group: 'learning' | 'personal';
  tone: 'blue' | 'orange' | 'violet' | 'cyan' | 'rose' | 'emerald' | 'amber';
}

export const appNavigation: NavigationItem[] = [
  {to: '/', label: 'Tổng quan', description: 'Lộ trình và hoạt động hôm nay', keywords: 'home dashboard', icon: Home, end: true, group: 'learning', tone: 'blue'},
  {to: '/exams', label: 'Luyện đề', description: 'Đề thi thử TOEIC đầy đủ', keywords: 'exam test thi thử', icon: BookOpenCheck, group: 'learning', tone: 'orange'},
  {to: '/parts', label: 'Theo Part', description: 'Tập trung từng dạng câu hỏi', keywords: 'part reading listening', icon: Target, group: 'learning', tone: 'violet'},
  {to: '/listening', label: 'Luyện nghe', description: 'Hội thoại và bài nói ngắn', keywords: 'audio nghe chép chính tả', icon: Headphones, group: 'learning', tone: 'cyan'},
  {to: '/vocabulary', label: 'Từ vựng', description: 'Ôn từ theo chủ đề', keywords: 'word flashcard từ mới', icon: BookOpen, group: 'learning', tone: 'rose'},
  {to: '/progress', label: 'Tiến độ', description: 'Thời gian và chuỗi học tập', keywords: 'chart streak thống kê', icon: BarChart3, group: 'personal', tone: 'emerald'},
  {to: '/leaderboard', label: 'Xếp hạng', description: 'Thành tích cộng đồng', keywords: 'rank cộng đồng thi đua', icon: Trophy, group: 'personal', tone: 'amber'},
];
