import {ArrowRight, CheckCircle2, MessageCircle, Send, ShieldCheck, Users, X} from 'lucide-react';
import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {useAuthStore} from '../../app/store/authStore';
import brandLogo from '../../assets/toeic-master-logo-v3.webp';

type ChatMessage = {id: number; name: string; content: string; time: string; mine?: boolean};

const initialMessages: ChatMessage[] = [
  {id: 1, name: 'Minh Anh', content: 'Mọi người hôm nay luyện Part 5 chưa?', time: '09:24'},
  {id: 2, name: 'Tuấn', content: 'Mình vừa làm xong, phần từ loại khá hay đó 👌', time: '09:26'},
  {id: 3, name: 'Mèo Lá', content: 'Tối nay 20:30 có phiên luyện nghe chung nhé!', time: '09:28'},
];

export function GroupChat() {
  const user = useAuthStore((state) => state.currentUser);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && user) inputRef.current?.focus();
  }, [open, user]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content) return;
    setMessages((current) => [...current, {
      id: Date.now(),
      name: user?.fullName || 'Bạn',
      content,
      time: new Intl.DateTimeFormat('vi-VN', {hour: '2-digit', minute: '2-digit'}).format(new Date()),
      mine: true,
    }]);
    setDraft('');
  };

  return (
    <>
      <button className={`chat-launcher ${open ? 'is-open' : ''}`} onClick={() => setOpen((value) => !value)} aria-label={open ? 'Đóng nhóm chat' : 'Mở nhóm chat'} aria-expanded={open}>
        <MessageCircle size={23} strokeWidth={2.25}/>
      </button>
      {open && (
        <section className={`chat-panel ${user ? 'member-chat-panel' : 'guest-chat-panel'}`} role="dialog" aria-modal="false" aria-label={user ? 'Nhóm chat TOEIC 750+' : 'Giới thiệu cộng đồng TOEIC Master'}>
          <header className="chat-header">
            <img src={brandLogo} alt="" width="256" height="256"/>
            <div>
              <b>{user ? 'Nhóm TOEIC 750+' : 'Cộng đồng TOEIC Master'}</b>
              <span><i/> {user ? '24 thành viên đang online' : 'Luôn sẵn sàng đồng hành'}</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Đóng nhóm chat"><X size={19}/></button>
          </header>
          {user ? (
            <>
              <div className="chat-community-note"><Users size={16}/><span>Cùng học lịch sự, không chia sẻ đáp án trong lúc thi.</span></div>
              <div className="chat-messages" aria-live="polite">
                <div className="chat-date-divider"><span>Hôm nay</span></div>
                {messages.map((message) => (
                  <article className={message.mine ? 'mine' : ''} key={message.id}>
                    {!message.mine && <span className="message-avatar">{message.name.slice(0, 1)}</span>}
                    <div><small>{message.name} · {message.time}</small><p>{message.content}</p></div>
                  </article>
                ))}
              </div>
              <form className="chat-compose" onSubmit={submit}>
                <input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={280} placeholder="Nhắn vào nhóm..." aria-label="Nội dung tin nhắn"/>
                <button disabled={!draft.trim()} aria-label="Gửi tin nhắn"><Send size={18}/></button>
              </form>
            </>
          ) : (
            <div className="guest-chat-content">
              <span className="guest-chat-icon"><Users size={26}/></span>
              <p className="chat-eyebrow">NHÓM HỌC TẬP RIÊNG</p>
              <h2>Học cùng nhau,<br/>tiến bộ nhanh hơn.</h2>
              <p>Đăng nhập để tham gia thảo luận, nhận lời nhắc học và chia sẻ kinh nghiệm với cộng đồng TOEIC.</p>
              <ul>
                <li><CheckCircle2 size={16}/> Trao đổi mẹo làm từng Part</li>
                <li><CheckCircle2 size={16}/> Tham gia phiên luyện nghe chung</li>
                <li><CheckCircle2 size={16}/> Đồng bộ cùng tiến độ cá nhân</li>
              </ul>
              <Link className="chat-login-cta" to="/login" onClick={() => setOpen(false)}>
                Đăng nhập bằng Google <ArrowRight size={17}/>
              </Link>
              <small className="chat-security-note"><ShieldCheck size={14}/> Không cần tạo thêm mật khẩu</small>
            </div>
          )}
        </section>
      )}
    </>
  );
}
