import {lazy, Suspense} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {PublicRoute} from './guards';
import {LoadingMascot} from '../../shared/components/LoadingMascot';

const HomePage = lazy(() => import('../../pages/HomePage').then((module) => ({default: module.HomePage})));
const ExamsPage = lazy(() => import('../../pages/ExamsPage').then((module) => ({default: module.ExamsPage})));
const ExamDetailPage = lazy(() => import('../../pages/ExamDetailPage').then((module) => ({default: module.ExamDetailPage})));
const StudyPage = lazy(() => import('../../pages/StudyPage').then((module) => ({default: module.StudyPage})));
const ProgressPage = lazy(() => import('../../pages/ProgressPage').then((module) => ({default: module.ProgressPage})));
const LeaderboardPage = lazy(() => import('../../pages/LeaderboardPage').then((module) => ({default: module.LeaderboardPage})));
const LoginPage = lazy(() => import('../../features/auth/pages/AuthPages').then((module) => ({default: module.LoginPage})));
const RegisterPage = lazy(() => import('../../features/auth/pages/AuthPages').then((module) => ({default: module.RegisterPage})));
const ForgotPasswordPage = lazy(() => import('../../features/auth/pages/ForgotPasswordPage').then((module) => ({default: module.ForgotPasswordPage})));
const StatusPage = lazy(() => import('../../pages/StatusPage').then((module) => ({default: module.StatusPage})));

const RouteLoader = () => <div className="route-loader"><LoadingMascot label="Đang mở không gian học..."/></div>;

export const AppRouter = () => (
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
        <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage/></PublicRoute>}/>
        <Route path="/progress" element={<ProgressPage/>}/>
        <Route path="/leaderboard" element={<LeaderboardPage/>}/>
        <Route path="/403" element={<StatusPage code="403" title="Bạn không có quyền truy cập"/>}/>
        <Route path="*" element={<StatusPage code="404" title="Không tìm thấy trang"/>}/>
      </Routes>
    </Suspense>
  </BrowserRouter>
);
