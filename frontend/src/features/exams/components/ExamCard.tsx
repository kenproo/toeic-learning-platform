import {ArrowUpRight, BookOpen, CheckCircle2, Clock3, FileText, Headphones} from 'lucide-react';
import {memo} from 'react';
import {Link} from 'react-router-dom';
import listeningStudent from '../../../assets/listening-student.webp';
import studyCommunity from '../../../assets/study-community.webp';
import studyScene from '../../../assets/student-study-real.webp';
import vocabularyStudent from '../../../assets/vocabulary-student.webp';

export type Exam = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  examType: string;
};

const labels: Record<string, string> = {
  FULL_TEST: 'Full test',
  LISTENING_TEST: 'Listening',
  READING_TEST: 'Reading',
  PART_TEST: 'Theo Part',
};

const coverByType: Record<string, string> = {
  FULL_TEST: studyScene,
  LISTENING_TEST: listeningStudent,
  READING_TEST: studyCommunity,
  PART_TEST: vocabularyStudent,
};

type ExamCardProps = {
  exam: Exam;
  index: number;
};

export const ExamCard = memo(function ExamCard({exam, index}: ExamCardProps) {
  const isListening = exam.examType === 'LISTENING_TEST';
  const cover = coverByType[exam.examType] ?? studyScene;

  return (
    <article className="exam-card">
      <div className={`exam-cover cover-${index % 4}`}>
        <img src={cover} alt="" width="720" height="480" loading="lazy" decoding="async"/>
        <span>{labels[exam.examType] ?? exam.examType}</span>
        {isListening ? <Headphones size={28}/> : <BookOpen size={28}/>}
        <strong>{String(index + 1).padStart(2, '0')}</strong>
      </div>
      <div className="exam-card-body">
        <div className="exam-card-label">
          <span>TOEIC</span>
          <span className="exam-solution-label"><CheckCircle2 size={12}/> Có lời giải</span>
        </div>
        <h2>{exam.title}</h2>
        <p>{exam.description || 'Luyện tập theo cấu trúc TOEIC chuẩn với lời giải chi tiết sau khi hoàn thành.'}</p>
        <div className="exam-meta">
          <span><Clock3 size={15}/>{exam.durationMinutes} phút</span>
          <span><FileText size={15}/>{exam.totalQuestions} câu</span>
        </div>
        <Link to={`/exams/${exam.id}`}>
          Xem chi tiết <ArrowUpRight size={16}/>
        </Link>
      </div>
    </article>
  );
});
