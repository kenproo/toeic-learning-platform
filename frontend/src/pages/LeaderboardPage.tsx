import {Clock3, Flame, Medal, Trophy} from 'lucide-react';
import {useState} from 'react';
import {AppShell} from '../shared/components/AppShell';
import {getProgressStats, useProgressStore} from '../features/progress/progressStore';
import {useAuthStore} from '../app/store/authStore';
import communityImage from '../assets/study-community.webp';

const learners = [
  {name: 'Minh Anh', minutes: 485, streak: 24},
  {name: 'Quang Huy', minutes: 438, streak: 31},
  {name: 'Ngọc Linh', minutes: 391, streak: 18},
  {name: 'Gia Bảo', minutes: 346, streak: 15},
  {name: 'Thu Trang', minutes: 315, streak: 12},
];

export function LeaderboardPage() {
  const [mode, setMode] = useState<'minutes'|'streak'>('minutes');
  const progress = useProgressStore();
  const stats = getProgressStats(progress.dailyMinutes);
  const user = useAuthStore((state) => state.currentUser);
  const entries = [...learners, {name: user?.fullName || 'Bạn', minutes: stats.totalMinutes, streak: stats.currentStreak}]
    .sort((a, b) => b[mode] - a[mode]);

  return (
    <AppShell>
      <section className="leaderboard-hero">
        <div><p className="page-kicker">CỘNG ĐỒNG TOEIC MASTER</p><h1>Cùng nhau giữ nhịp học</h1><p>Thi đua lành mạnh theo tổng thời gian học và chuỗi ngày liên tiếp trong tuần.</p></div>
        <img src={communityImage} alt="Nhóm học viên Việt Nam cùng học TOEIC" width="1440" height="810" decoding="async"/>
      </section>
      <section className="leaderboard-panel">
        <div className="leaderboard-tabs">
          <button className={mode === 'minutes' ? 'active' : ''} onClick={() => setMode('minutes')}><Clock3/> Thời gian học</button>
          <button className={mode === 'streak' ? 'active' : ''} onClick={() => setMode('streak')}><Flame/> Chuỗi học tập</button>
        </div>
        <div className="ranking-list">
          {entries.map((entry, index) => {
            const mine = entry.name === (user?.fullName || 'Bạn');
            return <article key={`${entry.name}-${index}`} className={mine ? 'is-mine' : ''}>
              <span className={`rank rank-${index + 1}`}>{index < 3 ? <Medal/> : index + 1}</span>
              <div className="rank-avatar">{entry.name.slice(0, 1)}</div>
              <div><b>{entry.name}{mine && <em>Bạn</em>}</b><small>{mode === 'minutes' ? 'Tổng thời gian trong tuần' : 'Chuỗi hiện tại'}</small></div>
              <strong>{mode === 'minutes' ? `${entry.minutes} phút` : `${entry.streak} ngày`}</strong>
            </article>;
          })}
        </div>
        <p className="leaderboard-note"><Trophy/> Bảng cộng đồng đang dùng dữ liệu mẫu; thành tích của bạn được tính trực tiếp từ các phiên học đã ghi nhận trên thiết bị.</p>
      </section>
    </AppShell>
  );
}
