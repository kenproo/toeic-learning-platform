import {useQuery} from '@tanstack/react-query';
import {BookOpen, ChevronDown, Clock3, FileText, Headphones, Search, Users} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import client from '../shared/api/axiosClient';
import {API_ENDPOINTS} from '../shared/constants/apiEndpoints';
import type {ApiResponse, PageResponse} from '../shared/types/api';
import {AppShell} from '../shared/components/AppShell';
import {EmptyState, ErrorState, LoadingSpinner} from '../shared/components/feedback';
import studyScene from '../assets/student-study-real.webp';

type Exam = {id:string; title:string; description:string; durationMinutes:number; totalQuestions:number; examType:string};
const labels: Record<string, string> = {FULL_TEST:'Full test', LISTENING_TEST:'Listening', READING_TEST:'Reading', PART_TEST:'Theo Part'};
const tabs = [
  ['ALL', 'Tất cả'],
  ['FULL_TEST', 'Full test'],
  ['LISTENING_TEST', 'Listening'],
  ['READING_TEST', 'Reading'],
  ['PART_TEST', 'Theo Part'],
];

export function ExamsPage() {
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('ALL');
  const query = useQuery({
    queryKey: ['exams'],
    queryFn: () => client.get<ApiResponse<PageResponse<Exam>>>(API_ENDPOINTS.exams.list).then((response) => response.data.data!),
  });
  const exams = useMemo(() => (query.data?.content ?? []).filter((exam) => {
    const matchesType = activeType === 'ALL' || exam.examType === activeType;
    const keyword = search.trim().toLocaleLowerCase('vi');
    return matchesType && (!keyword || `${exam.title} ${exam.description}`.toLocaleLowerCase('vi').includes(keyword));
  }), [activeType, query.data?.content, search]);

  return (
    <AppShell>
      <section className="listing-header">
        <div>
          <p className="page-kicker">THƯ VIỆN ĐỀ THI</p>
          <h1>Luyện thi TOEIC</h1>
          <p>Đề thi bám sát cấu trúc ETS, có đồng hồ, tự động lưu và báo cáo chi tiết sau khi nộp bài.</p>
        </div>
        <div className="listing-stat"><BookOpen size={21}/><span><b>{query.data?.totalElements ?? 0}</b><small>đề đang mở</small></span></div>
      </section>

      <section className="exam-controls">
        <div className="exam-tabs" role="tablist" aria-label="Lọc loại đề">
          {tabs.map(([value, label]) => <button key={value} className={activeType === value ? 'active' : ''} onClick={() => setActiveType(value)}>{label}</button>)}
        </div>
        <label className="exam-search">
          <Search size={18}/>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tìm tên đề thi..." aria-label="Tìm tên đề thi"/>
        </label>
      </section>

      {query.isLoading ? <LoadingSpinner/> :
        query.isError ? <ErrorState error={query.error} onRetry={() => query.refetch()}/> :
        !exams.length ? <EmptyState title={search ? 'Không tìm thấy đề phù hợp' : 'Chưa có đề thi công khai'}/> :
        <div className="exam-grid">
          {exams.map((exam, index) => (
            <article className="exam-card" key={exam.id}>
              <div className={`exam-cover cover-${index % 4}`}>
                <img src={studyScene} alt="" width="1440" height="795" loading="lazy" decoding="async"/>
                <span>{labels[exam.examType] ?? exam.examType}</span>
                {exam.examType === 'LISTENING_TEST' ? <Headphones size={30}/> : <BookOpen size={30}/>}
                <strong>{String(index + 1).padStart(2, '0')}</strong>
              </div>
              <div className="exam-card-body">
                <div className="exam-card-label"><span>TOEIC</span><span>2026</span></div>
                <h2>{exam.title}</h2>
                <p>{exam.description || 'Luyện tập theo cấu trúc TOEIC chuẩn với lời giải chi tiết.'}</p>
                <div className="exam-meta">
                  <span><Clock3 size={15}/>{exam.durationMinutes} phút</span>
                  <span><FileText size={15}/>{exam.totalQuestions} câu</span>
                  <span><Users size={15}/>{128 + index * 37} lượt làm</span>
                </div>
                <Link to={`/exams/${exam.id}`}>Xem chi tiết <ChevronDown className="link-arrow" size={16}/></Link>
              </div>
            </article>
          ))}
        </div>}
    </AppShell>
  );
}
