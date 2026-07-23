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
}

export const appNavigation: NavigationItem[] = [
  {to: '/', label: 'Tổng quan', description: 'Lộ trình và hoạt động hôm nay', keywords: 'home dashboard', icon: Home, end: true, group: 'learning'},
  {to: '/exams', label: 'Luyện theo đề', description: 'Đề thi thử TOEIC đầy đủ', keywords: 'exam test thi thử', icon: BookOpenCheck, group: 'learning'},
  {to: '/parts', label: 'Luyện theo Part', description: 'Tập trung từng dạng câu hỏi', keywords: 'part reading listening', icon: Target, group: 'learning'},
  {to: '/listening', label: 'Luyện nghe', description: 'Hội thoại và bài nói ngắn', keywords: 'audio nghe chép chính tả', icon: Headphones, group: 'learning'},
  {to: '/vocabulary', label: 'Từ vựng', description: 'Ôn từ theo chủ đề', keywords: 'word flashcard từ mới', icon: BookOpen, group: 'learning'},
  {to: '/progress', label: 'Tiến độ', description: 'Thời gian và chuỗi học tập', keywords: 'chart streak thống kê', icon: BarChart3, group: 'personal'},
  {to: '/leaderboard', label: 'Bảng xếp hạng', description: 'Thành tích cộng đồng', keywords: 'rank cộng đồng thi đua', icon: Trophy, group: 'personal'},
];
