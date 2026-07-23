import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  Clock3,
  Flame,
  Headphones,
  Play,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {AppShell} from '../shared/components/AppShell';
import {useAuthStore} from '../app/store/authStore';
import studyScene from '../assets/student-study-real.webp';
import vocabularyImage from '../assets/vocabulary-student.webp';
import listeningImage from '../assets/listening-student.webp';
import {getProgressStats, useProgressStore} from '../features/progress/progressStore';

const quickActions = [
  {to: '/exams', icon: BookOpenCheck, title: 'Thi thử TOEIC', text: 'Đề full 200 câu, mô phỏng đúng thời gian thi', tone: 'blue'},
  {to: '/parts', icon: Target, title: 'Luyện theo Part', text: 'Tập trung vào kỹ năng bạn đang cần cải thiện', tone: 'violet'},
  {to: '/listening', icon: Headphones, title: 'Luyện nghe', text: 'Nghe chép chính tả với nội dung công sở thực tế', tone: 'cyan'},
  {to: '/vocabulary', icon: BookOpen, title: 'Học từ vựng', text: 'Ghi nhớ từ theo ngữ cảnh và ôn lặp ngắt quãng', tone: 'orange'},
];

const parts = [
  ['01', 'Mô tả tranh', '6 câu', 'Listening'],
  ['02', 'Hỏi – đáp', '25 câu', 'Listening'],
  ['03', 'Đoạn hội thoại', '39 câu', 'Listening'],
  ['04', 'Bài nói ngắn', '30 câu', 'Listening'],
  ['05', 'Hoàn thành câu', '30 câu', 'Reading'],
  ['06', 'Hoàn thành đoạn văn', '16 câu', 'Reading'],
  ['07', 'Đọc hiểu', '54 câu', 'Reading'],
];

export function HomePage() {
  const user = useAuthStore((state) => state.currentUser);
  const firstName = user?.fullName.trim().split(' ').at(-1);
  const dailyMinutes = useProgressStore((state) => state.dailyMinutes);
  const progress = getProgressStats(dailyMinutes);
  const todayLabel = new Intl.DateTimeFormat('vi-VN', {weekday: 'long', day: 'numeric', month: 'long'}).format(new Date()).toLocaleUpperCase('vi');

  return (
    <AppShell>
      <section className="dashboard-heading">
        <div>
          <p className="page-kicker">{todayLabel}</p>
          <h1>{firstName ? `Chào ${firstName}, tiếp tục tiến bộ nhé!` : 'Hôm nay bạn muốn luyện gì?'}</h1>
          <p>Mỗi phiên học ngắn đều đưa bạn gần hơn đến mục tiêu TOEIC.</p>
        </div>
        <Link className="button button-soft" to="/progress"><BarChart3 size={18}/> Xem tiến độ</Link>
      </section>

      <div className="hero-dashboard-row">
        <section className="goal-banner">
          <div className="goal-copy">
            <span className="goal-badge"><Sparkles size={15}/> LỘ TRÌNH HÔM NAY</span>
            <h2>Tăng tốc đến mục tiêu <strong>750+</strong></h2>
            <p>Hoàn thành một bài Part 5 trong 15 phút để củng cố ngữ pháp và giữ chuỗi học 7 ngày.</p>
            <div className="goal-actions">
              <Link className="button button-white" to="/parts"><Play size={17} fill="currentColor"/> Bắt đầu luyện</Link>
              <span><Clock3 size={16}/> Khoảng 15 phút</span>
            </div>
          </div>
          <div className="goal-visual">
            <img
              src={studyScene}
              alt="Học viên thật đang luyện TOEIC cùng laptop và tai nghe"
            width="1440"
            height="795"
              decoding="async"
              fetchPriority="high"
            />
            <div className="visual-score" aria-label="Tiến độ mục tiêu 750 điểm">
              <span><b>615</b><small>/ 750 điểm</small></span>
              <em>+35 tháng này</em>
            </div>
          </div>
        </section>

        <aside className="today-card">
          <div className="today-title"><span><Flame size={20}/></span><div><b>{progress.currentStreak} ngày liên tiếp</b><small>Chuỗi học hiện tại</small></div></div>
          <div className="week-row">
            {progress.week.map((day) => (
              <div key={day.key} className={day.minutes ? 'done' : day.isToday ? 'today' : ''}><span>{day.minutes ? '✓' : day.date}</span><small>{day.label}</small></div>
            ))}
          </div>
          <div className="daily-target">
            <div><span><CalendarDays size={17}/></span><p><b>Mục tiêu ngày</b><small>{progress.todayMinutes} / 30 phút</small></p></div>
            <div className="mini-progress"><i style={{width: `${Math.min(100, progress.todayMinutes / 30 * 100)}%`}}/></div>
          </div>
        </aside>
      </div>

      <section className="dashboard-section quick-section">
        <div className="section-title-row">
          <div><p className="section-kicker">BẮT ĐẦU NHANH</p><h2>Chọn cách học phù hợp</h2></div>
        </div>
        <div className="quick-grid">
          {quickActions.map(({to, icon: Icon, title, text, tone}) => (
            <Link className={`quick-card ${tone}`} to={to} key={title}>
              <span className="quick-icon"><Icon size={22}/></span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <ArrowRight size={18}/>
            </Link>
          ))}
        </div>
      </section>

      <section className="dashboard-section parts-dashboard">
        <div className="section-title-row">
          <div><p className="section-kicker">7 PHẦN TRỌNG TÂM</p><h2>Luyện tập theo từng Part</h2></div>
          <Link to="/parts">Xem tất cả <ArrowRight size={16}/></Link>
        </div>
        <div className="part-list">
          {parts.map(([number, name, count, skill]) => (
            <Link to={`/parts?part=${Number(number)}`} className="part-row" key={number}>
              <span className={`part-index ${skill === 'Listening' ? 'listening' : 'reading'}`}>{number}</span>
              <div><h3>{name}</h3><p>{skill}</p></div>
              <span className="question-count">{count}</span>
              <ArrowRight size={17}/>
            </Link>
          ))}
        </div>
      </section>

      <section className="learning-gallery">
        <article className="gallery-feature">
          <img src={listeningImage} alt="Học viên luyện nghe TOEIC với tai nghe" width="1440" height="810" loading="lazy" decoding="async"/>
          <div><p>HỌC ĐỀU MỖI NGÀY</p><h2>15 phút tập trung có thể tạo nên khác biệt lớn.</h2><Link to="/listening">Bắt đầu một bài nghe <ArrowRight size={16}/></Link></div>
        </article>
        <div className="gallery-stack">
          <Link to="/vocabulary" className="gallery-small vocabulary-image">
            <img src={vocabularyImage} alt="Học viên ôn từ vựng bằng flashcard" width="1440" height="810" loading="lazy" decoding="async"/>
            <div><span>5 phút</span><h3>Ôn nhanh 20 từ vựng</h3></div>
          </Link>
          <Link to="/exams" className="gallery-small exam-image">
            <img src={studyScene} alt="" width="1440" height="795" loading="lazy" decoding="async"/>
            <div><span>120 phút</span><h3>Thử sức với Full Test</h3></div>
          </Link>
        </div>
      </section>

      <section className="insight-banner">
        <span><Trophy size={24}/></span>
        <div><p>GỢI Ý TỪ KẾT QUẢ GẦN NHẤT</p><h3>Bạn đang làm tốt Part 1. Hãy ưu tiên Part 5 để cải thiện độ chính xác ngữ pháp.</h3></div>
        <Link to="/parts?part=5">Luyện Part 5 <ArrowRight size={16}/></Link>
      </section>
    </AppShell>
  );
}
