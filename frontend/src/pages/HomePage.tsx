import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  Headphones,
  LineChart,
  LogIn,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Trophy,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {AppShell} from '../shared/components/AppShell';
import {useAuthStore} from '../app/store/authStore';
import studyScene from '../assets/student-study-real.webp';
import vocabularyImage from '../assets/vocabulary-student.webp';
import listeningImage from '../assets/listening-student.webp';
import examSessionImage from '../assets/toeic-exam-session.webp';
import communityImage from '../assets/study-community.webp';
import {getProgressStats, useProgressStore} from '../features/progress/progressStore';
import {DEMO_ANALYTICS, getDemoDailyMinutes} from '../features/demo/demoData';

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

function GuestOverview() {
  return (
    <AppShell>
      <section className="guest-overview-hero">
        <span className="hero-orb hero-orb-one" aria-hidden="true"/>
        <span className="hero-orb hero-orb-two" aria-hidden="true"/>
        <div className="guest-overview-copy">
          <p className="page-kicker"><Sparkles size={14}/> NỀN TẢNG LUYỆN THI TOEIC CÁ NHÂN HÓA</p>
          <h1>Học có chiến lược.<br/><span>Tiến bộ bằng dữ liệu.</span></h1>
          <p>Luyện đủ 7 Part, theo dõi từng phiên học và nhận gợi ý đúng kỹ năng cần cải thiện trong một trải nghiệm liền mạch.</p>
          <div className="guest-overview-actions">
            <Link className="button guest-google-cta" to="/login"><b aria-hidden="true">G</b> Đăng nhập bằng Google</Link>
            <Link className="guest-explore-link" to="/exams">Khám phá đề thi <ArrowRight size={17}/></Link>
          </div>
          <div className="guest-trust-row">
            <span><CheckCircle2 size={16}/> Không cần mật khẩu</span>
            <span><ShieldCheck size={16}/> Đăng nhập an toàn</span>
          </div>
        </div>
        <figure className="guest-overview-media">
          <img
            src={studyScene}
            alt="Học viên luyện TOEIC với laptop và tai nghe"
            width="1440"
            height="795"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>
            <span><LineChart size={18}/></span>
            <div><small>THEO DÕI TIẾN ĐỘ</small><b>Biết rõ điểm mạnh và phần cần cải thiện</b></div>
          </figcaption>
          <div className="hero-score-chip" aria-hidden="true">
            <span><Trophy size={16}/></span>
            <div><small>MỤC TIÊU</small><b>750+ TOEIC</b></div>
          </div>
          <div className="hero-study-chip" aria-hidden="true">
            <span><Flame size={15}/></span>
            <b>Học đều mỗi ngày</b>
          </div>
        </figure>
      </section>

      <section className="guest-product-stats" aria-label="Thông tin nền tảng">
        <article><strong>7 Part</strong><span>Đủ cấu trúc Listening và Reading</span></article>
        <article><strong>200 câu</strong><span>Một bài Full Test tiêu chuẩn</span></article>
        <article><strong>120 phút</strong><span>Làm quen áp lực thi thật</span></article>
        <article><strong>3 công cụ</strong><span>Nghe, từ vựng và phân tích</span></article>
      </section>

      <section className="guest-value-grid" aria-label="Lợi ích của TOEIC Master">
        <article><span><BookOpenCheck size={22}/></span><div><small>LUYỆN ĐÚNG FORMAT</small><h2>Đủ 7 Part TOEIC</h2><p>Làm quen cấu trúc và áp lực thời gian như bài thi thật.</p></div></article>
        <article><span><Activity size={22}/></span><div><small>HIỂU KẾT QUẢ</small><h2>Phân tích sau mỗi bài</h2><p>Nhìn rõ tiến độ, độ chính xác và kỹ năng cần ưu tiên.</p></div></article>
        <article><span><Target size={22}/></span><div><small>LỘ TRÌNH CÁ NHÂN</small><h2>Học đúng trọng tâm</h2><p>Biến dữ liệu làm bài thành đề xuất luyện tập dễ hành động.</p></div></article>
      </section>

      <section className="guest-featured-section">
        <div className="section-title-row">
          <div><p className="section-kicker">GỢI Ý HÔM NAY</p><h2>Bài học nổi bật để bắt đầu ngay</h2></div>
          <Link to="/parts">Xem toàn bộ bài học <ArrowRight size={16}/></Link>
        </div>
        <div className="guest-featured-grid">
          <Link className="guest-lesson-card is-featured" to="/listening">
            <img src={listeningImage} alt="Học viên luyện nghe TOEIC" width="1440" height="810" loading="lazy" decoding="async"/>
            <div><span><Headphones size={15}/> LISTENING · 15 PHÚT</span><h3>Luyện phản xạ nghe trong ngữ cảnh công sở</h3><p>Nghe, ghi lại từ khóa và kiểm tra mức độ hiểu nội dung.</p><b>Bắt đầu bài học <ArrowRight size={16}/></b></div>
          </Link>
          <Link className="guest-lesson-card" to="/vocabulary">
            <img src={vocabularyImage} alt="Học viên ôn từ vựng bằng flashcard" width="1440" height="810" loading="lazy" decoding="async"/>
            <div><span><BookOpen size={15}/> TỪ VỰNG · 20 TỪ</span><h3>Workplace & Office</h3><p>Ôn theo ngữ cảnh và lặp lại ngắt quãng.</p><b>Học ngay <ArrowRight size={16}/></b></div>
          </Link>
          <Link className="guest-lesson-card" to="/parts?part=5">
            <img src={examSessionImage} alt="Học viên làm bài luyện TOEIC" width="1280" height="819" loading="lazy" decoding="async"/>
            <div><span><Clock3 size={15}/> PART 5 · 10 PHÚT</span><h3>Mini test ngữ pháp</h3><p>Nhận diện nhanh loại từ và cấu trúc câu.</p><b>Làm 10 câu <ArrowRight size={16}/></b></div>
          </Link>
        </div>
      </section>

      <section className="guest-parts-section">
        <div className="section-title-row">
          <div><p className="section-kicker">LUYỆN ĐÚNG KỸ NĂNG</p><h2>Chọn Part bạn cần cải thiện</h2></div>
          <Link to="/parts">Xem chi tiết <ArrowRight size={16}/></Link>
        </div>
        <div className="guest-part-grid">
          {parts.map(([number, name, count, skill]) => (
            <Link to={`/parts?part=${Number(number)}`} key={number}>
              <span className={skill === 'Listening' ? 'is-listening' : 'is-reading'}>{number}</span>
              <div><small>{skill}</small><b>{name}</b><em>{count}</em></div>
              <ChevronRight size={17}/>
            </Link>
          ))}
        </div>
      </section>

      <section className="guest-tool-section">
        <div className="section-title-row">
          <div><p className="section-kicker">KHÔNG CHỈ LÀ ĐỀ THI</p><h2>Bộ công cụ học TOEIC toàn diện</h2></div>
        </div>
        <div className="guest-tool-grid">
          <Link to="/vocabulary"><span><BookOpen size={22}/></span><div><h3>Từ vựng theo chủ đề</h3><p>Ghi nhớ từ bằng ngữ cảnh và flashcard.</p></div><ArrowRight size={17}/></Link>
          <Link to="/listening"><span><Headphones size={22}/></span><div><h3>Nghe và chép chính tả</h3><p>Tăng phản xạ với nội dung công sở thực tế.</p></div><ArrowRight size={17}/></Link>
          <Link to="/parts?part=5"><span><Target size={22}/></span><div><h3>Ngữ pháp trọng tâm</h3><p>Tập trung cấu trúc thường gặp ở Part 5–6.</p></div><ArrowRight size={17}/></Link>
          <Link to="/leaderboard"><span><Trophy size={22}/></span><div><h3>Bảng xếp hạng</h3><p>Giữ động lực cùng cộng đồng học tập.</p></div><ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="guest-preview-section">
        <div>
          <p className="section-kicker">BẮT ĐẦU KHÔNG ÁP LỰC</p>
          <h2>Một tài khoản, toàn bộ hành trình học.</h2>
          <p>Kết quả được lưu theo tài khoản để bạn tiếp tục đúng nơi đã dừng trên mọi thiết bị.</p>
        </div>
        <Link className="button" to="/login"><LogIn size={17}/> Bắt đầu với Google</Link>
        <img src={communityImage} alt="Cộng đồng học viên TOEIC cùng học và tiến bộ" width="1440" height="810" loading="lazy" decoding="async"/>
      </section>
    </AppShell>
  );
}

export function HomePage() {
  const user = useAuthStore((state) => state.currentUser);
  const isDemo = useAuthStore((state) => state.isDemo);
  const dailyMinutes = useProgressStore((state) => state.dailyMinutes);
  const sessions = useProgressStore((state) => state.sessions);
  const progress = getProgressStats(isDemo ? getDemoDailyMinutes() : dailyMinutes);
  if (!user) return <GuestOverview/>;

  const effectiveSessions = isDemo ? DEMO_ANALYTICS.sessions : sessions;
  const analytics = isDemo ? DEMO_ANALYTICS : undefined;
  const firstName = user.fullName.trim().split(' ').at(-1);
  const activeDaysThisWeek = progress.week.filter((day) => day.minutes > 0).length;
  const maxWeekMinutes = Math.max(30, ...progress.week.map((day) => day.minutes));
  const todayLabel = new Intl.DateTimeFormat('vi-VN', {weekday: 'long', day: 'numeric', month: 'long'}).format(new Date()).toLocaleUpperCase('vi');

  return (
    <AppShell>
      <section className="dashboard-heading">
        <div>
          <p className="page-kicker">{todayLabel}</p>
          <h1>{firstName ? `Chào ${firstName}, tiếp tục tiến bộ nhé!` : 'Hôm nay bạn muốn luyện gì?'}</h1>
          <p>Mỗi phiên học ngắn đều đưa bạn gần hơn đến mục tiêu TOEIC.</p>
        </div>
        <div className="dashboard-heading-actions">
          {isDemo && <span className="demo-data-badge"><TestTube2 size={15}/> Dữ liệu demo</span>}
          <Link className="button button-soft" to="/progress"><BarChart3 size={18}/> Xem tiến độ</Link>
        </div>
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
              <span><b>{analytics?.score ?? '750+'}</b><small>{analytics ? '/ 750 điểm' : 'Mục tiêu TOEIC'}</small></span>
              <em>{analytics ? `+${analytics.scoreDelta} tháng này` : 'Lộ trình 7 ngày'}</em>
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

      <section className="learning-analysis">
        <div className="section-title-row analysis-title-row">
          <div><p className="section-kicker">DỮ LIỆU CÁ NHÂN</p><h2>Phân tích hoạt động học tập</h2></div>
          <Link to="/progress">Xem báo cáo chi tiết <ArrowRight size={16}/></Link>
        </div>
        <div className="analysis-metric-grid">
          <article><small>PHIÊN ĐÃ HỌC</small><strong>{effectiveSessions}</strong><span>phiên luyện tập</span></article>
          <article><small>TỔNG THỜI GIAN</small><strong>{progress.totalMinutes}</strong><span>phút tập trung</span></article>
          <article><small>NHỊP HỌC TUẦN</small><strong>{activeDaysThisWeek}/7</strong><span>ngày có hoạt động</span></article>
          <article className={analytics ? '' : 'is-pending'}><small>ĐỘ CHÍNH XÁC</small><strong>{analytics ? `${analytics.accuracy}%` : '—'}</strong><span>{analytics ? `${analytics.completedTests} đề đã hoàn thành` : 'Cần hoàn thành một đề'}</span></article>
        </div>
        <div className="analysis-detail-grid">
          <article className="weekly-activity-card">
            <div className="analysis-card-heading"><div><small>7 NGÀY GẦN NHẤT</small><h3>Thời lượng luyện tập</h3></div><BarChart3 size={20}/></div>
            <div className="home-week-chart">
              {progress.week.map((day) => (
                <div key={day.key} className={day.isToday ? 'is-today' : ''}>
                  <span><i style={{height: `${Math.max(8, day.minutes / maxWeekMinutes * 100)}%`}}/></span>
                  <b>{day.minutes}</b>
                  <small>{day.label}</small>
                </div>
              ))}
            </div>
          </article>
          <article className="skill-diagnosis-card">
            <div className="analysis-card-heading"><div><small>CHẨN ĐOÁN KỸ NĂNG</small><h3>Điểm mạnh và phần cần cải thiện</h3></div><Target size={20}/></div>
            {analytics ? (
              <div className="skill-analysis-list">
                {analytics.skills.map((skill) => (
                  <div key={skill.label}>
                    <p><b>{skill.label}</b><span>{skill.value}%</span></p>
                    <span><i className={`tone-${skill.tone}`} style={{width: `${skill.value}%`}}/></span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="analysis-empty-state">
                <span><LineChart size={24}/></span>
                <div><b>Chưa đủ dữ liệu làm bài</b><p>Hoàn thành một bài thi hoặc bài luyện Part để mở phân tích độ chính xác theo kỹ năng.</p></div>
              </div>
            )}
            <Link to="/exams">{analytics ? 'Luyện kỹ năng cần cải thiện' : 'Làm đề đầu tiên'} <ArrowRight size={16}/></Link>
          </article>
        </div>
      </section>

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
            <img src={examSessionImage} alt="Học viên làm đề thi thử TOEIC trong thời gian giới hạn" width="1280" height="819" loading="lazy" decoding="async"/>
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
