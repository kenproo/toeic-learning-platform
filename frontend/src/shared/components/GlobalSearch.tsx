import {Search, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {appNavigation} from '../config/navigation';

export function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const normalized = query.trim().toLocaleLowerCase('vi');
  const results = normalized
    ? appNavigation.filter((item) => `${item.label} ${item.description} ${item.keywords}`.toLocaleLowerCase('vi').includes(normalized)).slice(0, 5)
    : appNavigation.slice(1, 5);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        root.current?.querySelector('input')?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const select = (to: string) => {
    navigate(to);
    setQuery('');
    setOpen(false);
  };

  return <div className="global-search-wrap" ref={root}>
    <label className="global-search">
      <Search size={18}/>
      <input
        value={query}
        onChange={(event) => {setQuery(event.target.value); setOpen(true);}}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && results[0]) select(results[0].to);
        }}
        aria-label="Tìm kiếm nội dung học"
        aria-expanded={open}
        aria-controls="global-search-results"
        placeholder="Tìm đề thi, từ vựng, bài luyện..."
      />
      {query ? <button type="button" onClick={() => setQuery('')} aria-label="Xóa tìm kiếm"><X size={15}/></button> : <kbd>⌘ K</kbd>}
    </label>
    {open && <div className="search-popover" id="global-search-results">
      <p>{normalized ? 'KẾT QUẢ PHÙ HỢP' : 'TRUY CẬP NHANH'}</p>
      {results.length ? results.map(({to, label, description, icon: Icon}) => (
        <button type="button" key={to} onClick={() => select(to)}>
          <span><Icon size={17}/></span><div><b>{label}</b><small>{description}</small></div>
        </button>
      )) : <div className="search-empty">Không tìm thấy nội dung phù hợp.</div>}
    </div>}
  </div>;
}
