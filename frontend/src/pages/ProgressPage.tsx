import {BarChart3, CalendarCheck2, Clock3, Flame, Sparkles, Target, TrendingUp} from 'lucide-react';
import {AppShell} from '../shared/components/AppShell';
import {getProgressStats, useProgressStore} from '../features/progress/progressStore';
import progressCoachingImage from '../assets/progress-coaching.webp';
import {useAuthStore} from '../app/store/authStore';
import {DEMO_ANALYTICS, getDemoDailyMinutes} from '../features/demo/demoData';

export function ProgressPage() {
  const {dailyMinutes, sessions} = useProgressStore();
  const isDemo = useAuthStore((state) => state.isDemo);
  const stats = getProgressStats(isDemo ? getDemoDailyMinutes() : dailyMinutes);
  const effectiveSessions = isDemo ? DEMO_ANALYTICS.sessions : sessions;
  const maxMinutes = Math.max(30, ...stats.week.map((day) => day.minutes));

  return (
    <AppShell>
      <section className="dashboard-heading progress-visual-heading">
        <div className="progress-heading-copy">
          <p className="page-kicker"><Sparkles size={14}/> HÀNH TRÌNH CỦA BẠN</p>
          <h1>Tiến độ rõ ràng.<br/><span>Học đúng trọng tâm.</span></h1>
          <p>Mỗi phiên học được tổng hợp thành dữ liệu trực quan để bạn biết mình đang tiến bộ ở đâu và nên ưu tiên kỹ năng nào tiếp theo.</p>
        </div>
        <figure className="progress-hero-media">
          <img
            src={progressCoachingImage}
            alt="Học viên cùng người hướng dẫn xem lại tiến độ học TOEIC"
            width="1280"
            height="801"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption><TrendingUp size={17}/><span><b>Tiến bộ đều đặn</b><small>Duy trì nhịp học mỗi ngày</small></span></figcaption>
        </figure>
      </section>
      <div className="progress-stat-grid">
        <article><span><Flame/></span><small>CHUỖI HIỆN TẠI</small><b>{stats.currentStreak} ngày</b></article>
        <article><span><Target/></span><small>CHUỖI DÀI NHẤT</small><b>{stats.longestStreak} ngày</b></article>
        <article><span><Clock3/></span><small>TỔNG THỜI GIAN</small><b>{stats.totalMinutes} phút</b></article>
        <article><span><CalendarCheck2/></span><small>PHIÊN ĐÃ HỌC</small><b>{effectiveSessions} phiên</b></article>
      </div>
      <section className="progress-panel">
        <div className="section-title-row"><div><p className="section-kicker">7 NGÀY GẦN NHẤT</p><h2>Nhịp học trong tuần</h2></div><BarChart3/></div>
        <div className="week-chart">
          {stats.week.map((day) => (
            <div key={day.key} className={day.isToday ? 'is-today' : ''}>
              <span><i style={{height: `${Math.max(6, day.minutes / maxMinutes * 100)}%`}}/></span>
              <b>{day.minutes}</b><small>{day.label}</small>
            </div>
          ))}
        </div>
        <p className="progress-hint">Mục tiêu gợi ý: 30 phút mỗi ngày. Hãy hoàn thành một bài ở Listening, Từ vựng hoặc từng Part để cập nhật biểu đồ.</p>
      </section>
    </AppShell>
  );
}
