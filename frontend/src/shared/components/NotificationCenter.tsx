import {Bell, CheckCircle2, Sparkles} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timeLabel: string;
  read: boolean;
}

export function NotificationCenter({notifications = []}: {notifications?: AppNotification[]}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return <div className="notification-center" ref={root}>
    <button
      type="button"
      className={`icon-button notification-button ${open ? 'is-open' : ''}`}
      aria-label={unreadCount ? `${unreadCount} thông báo chưa đọc` : 'Thông báo'}
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
    >
      <Bell size={19}/>
      {unreadCount > 0 && <span className="notification-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>}
    </button>

    {open && <section className="notification-popover" role="dialog" aria-label="Danh sách thông báo">
      <header>
        <div><h2>Thông báo</h2><p>{unreadCount ? `${unreadCount} thông báo chưa đọc` : 'Bạn đã xem hết thông báo'}</p></div>
        {unreadCount > 0 && <button type="button"><CheckCircle2 size={15}/> Đánh dấu đã đọc</button>}
      </header>
      <div className="notification-scroll" aria-live="polite">
        {notifications.length ? notifications.map((item) => <article key={item.id} className={item.read ? '' : 'is-unread'}>
          <span><Sparkles size={16}/></span>
          <div><b>{item.title}</b><p>{item.message}</p><small>{item.timeLabel}</small></div>
        </article>) : <div className="notification-empty">
          <span><Bell size={24}/><i><Sparkles size={11}/></i></span>
          <h3>Chưa có thông báo mới</h3>
          <p>Lịch học, chuỗi ngày và kết quả luyện tập sẽ xuất hiện tại đây.</p>
        </div>}
      </div>
      <footer><span className="status-dot"/> Thông báo học tập đang được bật</footer>
    </section>}
  </div>;
}
