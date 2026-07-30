import {BarChart3, ChevronRight, LogOut, Menu, Moon, Sparkles, Sun, Trophy, X} from 'lucide-react';
import {useState, type ReactNode} from 'react';
import {Link, NavLink} from 'react-router-dom';
import brandLogo from '../../assets/toeic-master-logo-v3.webp';
import {useAuthStore} from '../../app/store/authStore';
import {useTheme} from '../../app/theme/themeContext';
import {authApi} from '../../features/auth/api/authApi';
import {authSessionStorage} from '../../features/auth/model/authSessionStorage';
import {getProgressStats, useProgressStore} from '../../features/progress/progressStore';
import {appNavigation} from '../config/navigation';
import {GlobalSearch} from './GlobalSearch';
import {NotificationCenter} from './NotificationCenter';

function NavigationLinks({onNavigate, mobile = false}: {onNavigate: () => void; mobile?: boolean}) {
  const user = useAuthStore((state) => state.currentUser);
  const groups = mobile && user ? ['learning', 'personal'] as const : ['learning'] as const;

  return <>
    {groups.map((group) => (
      <div className={mobile ? 'mobile-nav-group' : 'desktop-nav-group'} key={group}>
        {mobile && <p>{group === 'learning' ? 'HỌC TẬP' : 'CÁ NHÂN'}</p>}
        {appNavigation.filter((item) => item.group === group).map(({to, label, icon: Icon, end, tone}) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({isActive}) => `horizontal-nav-link nav-tone-${tone}${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon"><Icon size={18}/></span>
            <span>{label}</span>
            {mobile && <ChevronRight className="nav-mobile-chevron" size={16}/>}
          </NavLink>
        ))}
      </div>
    ))}
  </>;
}

export function AppShell({children}: {children: ReactNode}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [logoutPending, setLogoutPending] = useState(false);
  const user = useAuthStore((state) => state.currentUser);
  const isDemo = useAuthStore((state) => state.isDemo);
  const clearSession = useAuthStore((state) => state.clearSession);
  const {theme, toggleTheme} = useTheme();
  const dailyMinutes = useProgressStore((state) => state.dailyMinutes);
  const progress = getProgressStats(dailyMinutes);
  const closeMenu = () => setMenuOpen(false);
  const handleLogout = async () => {
    if (logoutPending) return;
    setLogoutPending(true);
    setAccountOpen(false);
    const refreshToken = authSessionStorage.read().refreshToken;
    try {
      if (!isDemo && refreshToken) await authApi.logout(refreshToken);
    } catch {
      // Local logout must still complete when the API is unavailable.
    } finally {
      clearSession();
      setLogoutPending(false);
    }
  };

  return <div className="app-shell horizontal-shell">
    <button className={`nav-scrim ${menuOpen ? 'is-open' : ''}`} onClick={closeMenu} aria-label="Đóng menu"/>
    <header className="site-header">
      <div className="topbar">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark"><img src={brandLogo} alt="" width="256" height="256"/></span>
          <span className="brand-wordmark"><b>TOEIC</b><em>Master</em></span>
        </Link>

        <nav className="horizontal-nav" aria-label="Điều hướng chính">
          <NavigationLinks onNavigate={closeMenu}/>
        </nav>

        <div className="header-search"><GlobalSearch/></div>

        <div className="topbar-actions">
          {user && <Link className="header-streak" to="/progress" aria-label={`Chuỗi học ${progress.currentStreak} ngày`}>
            <Sparkles size={16}/><b>{progress.currentStreak}</b><span>ngày</span>
          </Link>}
          {user && <Link className="icon-button header-ranking" to="/leaderboard" aria-label="Bảng xếp hạng" title="Bảng xếp hạng">
            <Trophy size={18}/>
          </Link>}
          <button
            className="icon-button theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            title={theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}
          >
            {theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}
          </button>
          {user && <NotificationCenter/>}
          {user ? <div className="account-menu-wrap">
            <button
              className="header-user"
              type="button"
              title={user.email}
              aria-label="Mở menu tài khoản"
              aria-expanded={accountOpen}
              onClick={() => setAccountOpen((value) => !value)}
            >
              {user.fullName.slice(0, 1).toUpperCase()}
            </button>
            {accountOpen && <div className="account-popover">
              <div className="account-popover-profile">
                <span>{user.fullName.slice(0, 1).toUpperCase()}</span>
                <div><b>{user.fullName}</b><small>{user.email}</small></div>
              </div>
              {isDemo && <p className="account-demo-label">TÀI KHOẢN TRẢI NGHIỆM</p>}
              <Link to="/progress" onClick={() => setAccountOpen(false)}><BarChart3 size={16}/> Xem tiến độ</Link>
              <button type="button" onClick={handleLogout} disabled={logoutPending}>
                <LogOut size={16}/> {logoutPending ? 'Đang đăng xuất...' : 'Đăng xuất'}
              </button>
            </div>}
          </div> :
            <Link className="topbar-login" to="/login">Đăng nhập</Link>}
          <button
            className="icon-button menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21}/> : <Menu size={21}/>}
          </button>
        </div>
      </div>

      <div className={`mobile-nav-panel ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-search"><GlobalSearch/></div>
        <nav aria-label="Điều hướng trên thiết bị di động">
          <NavigationLinks onNavigate={closeMenu} mobile/>
        </nav>
        {user && <Link className="mobile-streak-card" to="/progress" onClick={closeMenu}>
          <span><Sparkles size={18}/></span>
          <div><b>Chuỗi học {progress.currentStreak} ngày</b><small>{progress.todayMinutes ? `Đã học ${progress.todayMinutes} phút hôm nay` : 'Học 15 phút để giữ nhịp'}</small></div>
          <ChevronRight size={16}/>
        </Link>}
        {!user && <Link className="mobile-login" to="/login" onClick={closeMenu}>Đăng nhập bằng Google</Link>}
      </div>
    </header>

    <div className="app-main">
      <main className="app-content page-enter">{children}</main>
    </div>
  </div>;
}
