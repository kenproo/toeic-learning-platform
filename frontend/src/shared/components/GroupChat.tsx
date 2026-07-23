import {MessageCircle, Send, Users, X} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import catMascot from '../../assets/green-cat-loader.webp';

type ChatMessage = {id: number; name: string; content: string; time: string; mine?: boolean};

const initialMessages: ChatMessage[] = [
  {id: 1, name: 'Minh Anh', content: 'Mọi người hôm nay luyện Part 5 chưa?', time: '09:24'},
  {id: 2, name: 'Tuấn', content: 'Mình vừa làm xong, phần từ loại khá hay đó 👌', time: '09:26'},
  {id: 3, name: 'Mèo Lá', content: 'Tối nay 20:30 có phiên luyện nghe chung nhé!', time: '09:28'},
];

export function GroupChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(initialMessages);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content) return;
    setMessages((current) => [...current, {
      id: Date.now(),
      name: 'Bạn',
      content,
      time: new Intl.DateTimeFormat('vi-VN', {hour: '2-digit', minute: '2-digit'}).format(new Date()),
      mine: true,
    }]);
    setDraft('');
  };

  return (
    <>
      <button className={`chat-launcher ${open ? 'is-open' : ''}`} onClick={() => setOpen((value) => !value)} aria-label={open ? 'Đóng nhóm chat' : 'Mở nhóm chat'} aria-expanded={open}>
        <MessageCircle size={22}/>
        <span>3</span>
      </button>
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Nhóm chat TOEIC 750+">
          <header className="chat-header">
            <img src={catMascot} alt="" width="320" height="320"/>
            <div><b>Nhóm TOEIC 750+</b><span><i/> 24 thành viên đang online</span></div>
            <button onClick={() => setOpen(false)} aria-label="Đóng nhóm chat"><X size={19}/></button>
          </header>
          <div className="chat-community-note"><Users size={16}/><span>Cùng học lịch sự, không chia sẻ đáp án trong lúc thi.</span></div>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message) => (
              <article className={message.mine ? 'mine' : ''} key={message.id}>
                {!message.mine && <span className="message-avatar">{message.name.slice(0, 1)}</span>}
                <div><small>{message.name} · {message.time}</small><p>{message.content}</p></div>
              </article>
            ))}
          </div>
          <form className="chat-compose" onSubmit={submit}>
            <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={280} placeholder="Nhắn vào nhóm..." aria-label="Nội dung tin nhắn"/>
            <button disabled={!draft.trim()} aria-label="Gửi tin nhắn"><Send size={18}/></button>
          </form>
        </section>
      )}
    </>
  );
}
