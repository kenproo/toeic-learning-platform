import {Bell, ChevronRight, Menu, Moon, Sparkles, Sun, X} from 'lucide-react';
import {useState, type ReactNode} from 'react';
import {Link, NavLink} from 'react-router-dom';
import {useAuthStore} from '../../app/store/authStore';
import {useTheme} from '../../app/theme/themeContext';
import {getProgressStats, useProgressStore} from '../../features/progress/progressStore';
import catMascot from '../../assets/green-cat-loader.webp';
import {appNavigation} from '../config/navigation';
import {GlobalSearch} from './GlobalSearch';

function NavigationGroup({group, onNavigate}: {group: 'learning'|'personal'; onNavigate: () => void}) {
  return <>
    <p className={`nav-group-label ${group === 'personal' ? 'nav-group-spaced' : ''}`}>{group === 'learning' ? 'HỌC TẬP' : 'CÁ NHÂN'}</p>
    {appNavigation.filter((item) => item.group === group).map(({to, label, icon: Icon, end}) => (
      <NavLink key={to} to={to} end={end} onClick={onNavigate}>
        <Icon size={19}/><span>{label}</span><ChevronRight className="nav-chevron" size={15}/>
      </NavLink>
    ))}
  </>;
}

export function AppShell({children}: {children: ReactNode}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = useAuthStore((state) => state.currentUser);
  const {theme, toggleTheme} = useTheme();
  const dailyMinutes = useProgressStore((state) => state.dailyMinutes);
  const progress = getProgressStats(dailyMinutes);
  const closeMenu = () => setMenuOpen(false);

  return <div className="app-shell">
    <button className={`sidebar-scrim ${menuOpen ? 'is-open' : ''}`} onClick={closeMenu} aria-label="Đóng menu"/>
    <aside className={`sidebar ${menuOpen ? 'is-open' : ''}`}>
      <div className="sidebar-brand-row">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark"><img src={catMascot} alt="" width="320" height="320"/></span>
          <span>TOEIC <em>Master</em></span>
        </Link>
        <button className="icon-button sidebar-close" onClick={closeMenu} aria-label="Đóng menu"><X size={20}/></button>
      </div>
      <nav className="sidebar-nav" aria-label="Điều hướng chính">
        <NavigationGroup group="learning" onNavigate={closeMenu}/>
        <NavigationGroup group="personal" onNavigate={closeMenu}/>
      </nav>
      <Link className="streak-card" to="/progress" onClick={closeMenu}>
        <span className="streak-icon"><Sparkles size={18}/></span>
        <div><b>Chuỗi học {progress.currentStreak} ngày</b><p>{progress.todayMinutes ? `Hôm nay đã học ${progress.todayMinutes} phút.` : 'Thêm 15 phút hôm nay để giữ nhịp học.'}</p></div>
        <ChevronRight size={15}/>
      </Link>
      {user ? <div className="sidebar-user">
        <span>{user.fullName.slice(0, 1).toUpperCase()}</span>
        <div><b>{user.fullName}</b><small>{user.email}</small></div>
      </div> : <Link className="sidebar-login" to="/login" onClick={closeMenu}>Đăng nhập</Link>}
    </aside>
    <div className="app-main">
      <header className="topbar">
        <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Mở menu"><Menu size={22}/></button>
        <GlobalSearch/>
        <div className="topbar-actions">
          <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'} title={theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <button className="icon-button notification-button" aria-label="Thông báo"><Bell size={19}/><span/></button>
          {!user && <Link className="topbar-login" to="/login">Đăng nhập</Link>}
        </div>
      </header>
      <main className="app-content page-enter">{children}</main>
    </div>
  </div>;
}
