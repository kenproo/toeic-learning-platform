import {BarChart3, CalendarCheck2, Clock3, Flame, Target} from 'lucide-react';
import {AppShell} from '../shared/components/AppShell';
import {getProgressStats, useProgressStore} from '../features/progress/progressStore';

export function ProgressPage() {
  const {dailyMinutes, sessions} = useProgressStore();
  const stats = getProgressStats(dailyMinutes);
  const maxMinutes = Math.max(30, ...stats.week.map((day) => day.minutes));

  return (
    <AppShell>
      <section className="dashboard-heading">
        <div><p className="page-kicker">HÀNH TRÌNH CỦA BẠN</p><h1>Tiến độ học tập</h1><p>Mỗi phiên học bạn ghi nhận sẽ được tổng hợp ngay trên thiết bị này.</p></div>
      </section>
      <div className="progress-stat-grid">
        <article><span><Flame/></span><small>CHUỖI HIỆN TẠI</small><b>{stats.currentStreak} ngày</b></article>
        <article><span><Target/></span><small>CHUỖI DÀI NHẤT</small><b>{stats.longestStreak} ngày</b></article>
        <article><span><Clock3/></span><small>TỔNG THỜI GIAN</small><b>{stats.totalMinutes} phút</b></article>
        <article><span><CalendarCheck2/></span><small>PHIÊN ĐÃ HỌC</small><b>{sessions} phiên</b></article>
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
