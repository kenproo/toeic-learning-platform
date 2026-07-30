import {useQuery} from '@tanstack/react-query';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock3,
  Headphones,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import {useDeferredValue, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import examHero from '../assets/toeic-exam-session.webp';
import {ExamCard, type Exam} from '../features/exams/components/ExamCard';
import client from '../shared/api/axiosClient';
import {AppShell} from '../shared/components/AppShell';
import {EmptyState, ErrorState} from '../shared/components/feedback';
import {API_ENDPOINTS} from '../shared/constants/apiEndpoints';
import type {ApiResponse, PageResponse} from '../shared/types/api';

const tabs = [
  {value: 'ALL', label: 'Tất cả'},
  {value: 'FULL_TEST', label: 'Full test'},
  {value: 'LISTENING_TEST', label: 'Listening'},
  {value: 'READING_TEST', label: 'Reading'},
  {value: 'PART_TEST', label: 'Theo Part'},
] as const;

function ExamGridSkeleton() {
  return (
    <div className="exam-grid" aria-label="Đang tải danh sách đề thi" aria-busy="true">
      {Array.from({length: 4}, (_, index) => (
        <div className="exam-card exam-card-skeleton" key={index} aria-hidden="true">
          <div className="skeleton-block skeleton-cover"/>
          <div className="exam-card-body">
            <div className="skeleton-line skeleton-label"/>
            <div className="skeleton-line skeleton-title"/>
            <div className="skeleton-line"/>
            <div className="skeleton-line skeleton-short"/>
            <div className="skeleton-line skeleton-meta"/>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExamsPage() {
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('ALL');
  const deferredSearch = useDeferredValue(search);
  const query = useQuery({
    queryKey: ['exams'],
    queryFn: () => client
      .get<ApiResponse<PageResponse<Exam>>>(API_ENDPOINTS.exams.list)
      .then((response) => response.data.data!),
  });

  const exams = useMemo(() => {
    const keyword = deferredSearch.trim().toLocaleLowerCase('vi');
    return (query.data?.content ?? []).filter((exam) => {
      const matchesType = activeType === 'ALL' || exam.examType === activeType;
      return matchesType && (!keyword || `${exam.title} ${exam.description}`.toLocaleLowerCase('vi').includes(keyword));
    });
  }, [activeType, deferredSearch, query.data?.content]);

  return (
    <AppShell>
      <section className="exam-library-hero">
        <div className="exam-hero-copy">
          <p className="page-kicker"><Sparkles size={14}/> THƯ VIỆN ĐỀ THI TOEIC</p>
          <h1>Luyện đề đúng chuẩn.<br/><span>Tiến bộ có chiến lược.</span></h1>
          <p className="exam-hero-description">
            Chọn đúng dạng bài, làm quen áp lực thời gian và xem lại từng lỗi sai trong một trải nghiệm học tập liền mạch.
          </p>
          <div className="exam-hero-actions">
            <a className="button exam-primary-action" href="#exam-library">
              Chọn đề bắt đầu <ArrowRight size={17}/>
            </a>
            <Link className="exam-secondary-action" to="/progress">Xem tiến độ của tôi</Link>
          </div>
          <ul className="exam-benefits" aria-label="Lợi ích khi luyện đề">
            <li><CheckCircle2 size={16}/> Tự động lưu tiến độ</li>
            <li><CheckCircle2 size={16}/> Giải thích từng câu</li>
            <li><CheckCircle2 size={16}/> Phân tích lỗi sai</li>
          </ul>
        </div>

        <div className="exam-hero-visual" aria-hidden="true">
          <img src={examHero} alt="" width="1280" height="819" fetchPriority="high" decoding="async"/>
          <div className="exam-score-card">
            <span><Target size={18}/></span>
            <div><small>Mục tiêu</small><strong>750+ TOEIC</strong></div>
          </div>
          <div className="exam-ready-card"><ShieldCheck size={17}/> Sẵn sàng làm bài</div>
        </div>
      </section>

      <section className="exam-trust-grid" aria-label="Thông tin thư viện đề thi">
        <article><span><BookOpenCheck size={21}/></span><div><strong>{query.data?.totalElements ?? '—'}</strong><small>Đề thi đang mở</small></div></article>
        <article><span><Clock3 size={21}/></span><div><strong>120 phút</strong><small>Mô phỏng thi thật</small></div></article>
        <article><span><Headphones size={21}/></span><div><strong>4 kỹ năng</strong><small>Luyện tập toàn diện</small></div></article>
      </section>

      <section className="exam-library-section" id="exam-library">
        <div className="exam-section-heading">
          <div>
            <p className="section-kicker">BẮT ĐẦU LUYỆN TẬP</p>
            <h2>Chọn đề phù hợp với mục tiêu</h2>
          </div>
          <span>{query.isSuccess ? `${exams.length} kết quả` : 'Đang cập nhật dữ liệu'}</span>
        </div>

        <div className="exam-controls">
          <div className="exam-tabs" role="tablist" aria-label="Lọc loại đề">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={activeType === tab.value}
                className={activeType === tab.value ? 'active' : ''}
                onClick={() => setActiveType(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <label className="exam-search">
            <Search size={18}/>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Tìm tên đề thi..."
              aria-label="Tìm tên đề thi"
            />
          </label>
        </div>

        {query.isLoading ? <ExamGridSkeleton/> :
          query.isError ? <ErrorState error={query.error} onRetry={() => query.refetch()}/> :
          !exams.length ? <EmptyState title={search ? 'Không tìm thấy đề phù hợp' : 'Chưa có đề thi công khai'}/> :
          <div className="exam-grid">
            {exams.map((exam, index) => <ExamCard exam={exam} index={index} key={exam.id}/>)}
          </div>}
      </section>
    </AppShell>
  );
}
