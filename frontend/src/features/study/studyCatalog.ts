import {BookOpen, Headphones, Target, type LucideIcon} from 'lucide-react';
import studyScene from '../../assets/student-study-real.webp';
import listeningImage from '../../assets/listening-student.webp';
import vocabularyImage from '../../assets/vocabulary-student.webp';

export type StudyPath = '/parts'|'/listening'|'/vocabulary';
export interface StudyModule {title: string; meta: string; progress: number}
export interface StudyCatalogItem {
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  modules: StudyModule[];
}

const withMeta = (titles: string[], createMeta: (index: number) => string): StudyModule[] =>
  titles.map((title, index) => ({title, meta: createMeta(index), progress: index < 2 ? 64 - index * 21 : 0}));

export const studyCatalog: Record<StudyPath, StudyCatalogItem> = {
  '/parts': {
    kicker: 'LUYỆN TẬP THEO KỸ NĂNG',
    title: 'Chọn Part cần cải thiện',
    description: 'Bài luyện ngắn, phản hồi ngay và tập trung đúng dạng câu hỏi trong đề TOEIC.',
    image: studyScene,
    imageAlt: 'Học viên luyện tập theo từng Part TOEIC',
    icon: Target,
    modules: withMeta(['Mô tả tranh', 'Hỏi – đáp', 'Đoạn hội thoại', 'Bài nói ngắn', 'Hoàn thành câu', 'Hoàn thành đoạn văn', 'Đọc hiểu'], (index) => `${index < 4 ? 'Listening' : 'Reading'} · ${10 + index * 4} câu`),
  },
  '/listening': {
    kicker: 'NGHE MỖI NGÀY',
    title: 'Luyện nghe theo ngữ cảnh',
    description: 'Nâng phản xạ nghe với nội dung công sở, hội thoại và bài nói chuẩn TOEIC.',
    image: listeningImage,
    imageAlt: 'Học viên luyện nghe TOEIC với tai nghe',
    icon: Headphones,
    modules: withMeta(['Business travel', 'Office conversation', 'Customer service', 'Company meeting', 'News & announcement', 'Shopping & services'], (index) => `${8 + index * 3} bài học · Trình độ A2–B2`),
  },
  '/vocabulary': {
    kicker: 'TỪ VỰNG THÔNG MINH',
    title: 'Học từ vựng TOEIC',
    description: 'Ghi nhớ theo chủ đề, ví dụ thực tế và lịch ôn được cá nhân hóa.',
    image: vocabularyImage,
    imageAlt: 'Học viên ôn từ vựng TOEIC bằng flashcard',
    icon: BookOpen,
    modules: withMeta(['600 từ TOEIC thiết yếu', 'Office & Personnel', 'Travel & Transportation', 'Marketing & Sales', 'Finance & Budget', 'Meetings & Events'], (index) => `${8 + index * 3} bài học · Trình độ A2–B2`),
  },
};
