import {lazy, Suspense} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {LoadingMascot} from '../../shared/components/LoadingMascot';
import {ProtectedRoute, PublicRoute, RoleBasedRoute} from './guards';

const HomePage = lazy(() =>
  import('../../pages/HomePage').then(({HomePage}) => ({default: HomePage}))
);
const ExamsPage = lazy(() =>
  import('../../pages/ExamsPage').then(({ExamsPage}) => ({default: ExamsPage}))
);
const ExamDetailPage = lazy(() =>
  import('../../pages/ExamDetailPage').then(({ExamDetailPage}) => ({default: ExamDetailPage}))
);
const StudyPage = lazy(() =>
  import('../../pages/StudyPage').then(({StudyPage}) => ({default: StudyPage}))
);
const ProgressPage = lazy(() =>
  import('../../pages/ProgressPage').then(({ProgressPage}) => ({default: ProgressPage}))
);
const LeaderboardPage = lazy(() =>
  import('../../pages/LeaderboardPage').then(({LeaderboardPage}) => ({default: LeaderboardPage}))
);
const LoginPage = lazy(() =>
  import('../../features/auth/pages/AuthPages').then(({LoginPage}) => ({default: LoginPage}))
);
const RegisterPage = lazy(() =>
  import('../../features/auth/pages/AuthPages').then(({RegisterPage}) => ({default: RegisterPage}))
);
const ForgotPasswordPage = lazy(() =>
  import('../../features/auth/pages/ForgotPasswordPage')
    .then(({ForgotPasswordPage}) => ({default: ForgotPasswordPage}))
);
const StatusPage = lazy(() =>
  import('../../pages/StatusPage').then(({StatusPage}) => ({default: StatusPage}))
);
const AdminPage = lazy(() =>
  import('../../pages/AdminPage').then(({AdminPage}) => ({default: AdminPage}))
);

function RouteLoader() {
  return (
    <div className="route-loader">
      <LoadingMascot label="Đang mở không gian học..."/>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader/>}>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/exams" element={<ExamsPage/>}/>
          <Route path="/exams/:id" element={<ExamDetailPage/>}/>
          <Route path="/parts" element={<StudyPage/>}/>
          <Route path="/listening" element={<StudyPage/>}/>
          <Route path="/vocabulary" element={<StudyPage/>}/>
          <Route path="/login" element={<PublicRoute><LoginPage/></PublicRoute>}/>
          <Route path="/register" element={<PublicRoute><RegisterPage/></PublicRoute>}/>
          <Route
            path="/forgot-password"
            element={<PublicRoute><ForgotPasswordPage/></PublicRoute>}
          />
          <Route
            path="/progress"
            element={<ProtectedRoute><ProgressPage/></ProtectedRoute>}
          />
          <Route
            path="/admin"
            element={<ProtectedRoute><RoleBasedRoute roles={['ADMIN']}><AdminPage/></RoleBasedRoute></ProtectedRoute>}
          />
          <Route path="/leaderboard" element={<LeaderboardPage/>}/>
          <Route
            path="/403"
            element={<StatusPage code="403" title="Bạn không có quyền truy cập"/>}
          />
          <Route
            path="*"
            element={<StatusPage code="404" title="Không tìm thấy trang"/>}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
