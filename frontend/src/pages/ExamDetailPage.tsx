import {useQuery} from '@tanstack/react-query';
import {ArrowLeft, CheckCircle2, Clock3, FileQuestion, Headphones, PlayCircle, ShieldCheck} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import client from '../shared/api/axiosClient';
import {API_ENDPOINTS} from '../shared/constants/apiEndpoints';
import type {ApiResponse} from '../shared/types/api';
import {ErrorState, LoadingSpinner} from '../shared/components/feedback';
import {AppShell} from '../shared/components/AppShell';

type Exam = {id:string; title:string; description:string; durationMinutes:number; totalQuestions:number; examType:string};

export function ExamDetailPage() {
  const {id = ''} = useParams();
  const query = useQuery({queryKey:['exam', id], queryFn:() => client.get<ApiResponse<Exam>>(API_ENDPOINTS.exams.detail(id)).then((response) => response.data.data!)});
  if (query.isLoading) return <AppShell><LoadingSpinner/></AppShell>;
  if (query.isError || !query.data) return <AppShell><ErrorState error={query.error} message={!query.error ? 'Không thể tải thông tin đề thi.' : undefined} onRetry={() => query.refetch()}/></AppShell>;
  const exam = query.data;
  return (
    <AppShell>
      <Link className="back-link" to="/exams"><ArrowLeft size={16}/> Quay lại thư viện đề</Link>
      <section className="exam-detail-hero">
        <div>
          <span className="type-label">{exam.examType.replaceAll('_', ' ')}</span>
          <h1>{exam.title}</h1>
          <p>{exam.description || 'Đề luyện TOEIC mô phỏng bài thi thực tế, giúp bạn đánh giá chính xác năng lực hiện tại.'}</p>
          <div className="detail-stats"><span><Clock3/> {exam.durationMinutes} phút</span><span><FileQuestion/> {exam.totalQuestions} câu hỏi</span><span><Headphones/> Listening & Reading</span></div>
        </div>
        <aside>
          <p>SẴN SÀNG BẮT ĐẦU?</p>
          <h3>Chọn một khoảng thời gian yên tĩnh để đạt kết quả chính xác nhất.</h3>
          <Link className="button wide" to={`/exams/${id}/attempt`}><PlayCircle size={18}/> Bắt đầu làm bài</Link>
          <small>Đồng hồ chỉ bắt đầu sau khi bạn nhấn nút.</small>
        </aside>
      </section>
      <section className="detail-content">
        <div><h2>Thông tin bài thi</h2><div className="info-list"><p><CheckCircle2/> Bám sát cấu trúc TOEIC hiện hành.</p><p><CheckCircle2/> Tự động lưu đáp án trong lúc làm bài.</p><p><CheckCircle2/> Xem điểm và lời giải sau khi nộp bài.</p><p><CheckCircle2/> Có thể tiếp tục bài thi chưa hoàn thành.</p></div></div>
        <div><h2>Lưu ý trước khi làm</h2><div className="notice"><ShieldCheck/><p>Chuẩn bị tai nghe và không gian yên tĩnh. Bạn có thể đánh dấu câu hỏi để quay lại trước khi nộp bài.</p></div></div>
      </section>
    </AppShell>
  );
}
