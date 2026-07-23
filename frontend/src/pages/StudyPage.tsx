import {CheckCircle2, Target, TrendingUp} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';
import {toast} from 'sonner';
import {AppShell} from '../shared/components/AppShell';
import {useProgressStore} from '../features/progress/progressStore';
import {studyCatalog, type StudyPath} from '../features/study/studyCatalog';
import {StudyModuleCard} from '../features/study/components/StudyModuleCard';

export function StudyPage() {
  const {pathname} = useLocation();
  const data = studyCatalog[pathname as StudyPath] ?? studyCatalog['/parts'];
  const recordSession = useProgressStore((state) => state.recordSession);
  const completeSession = () => {
    recordSession(15);
    toast.success('Đã ghi nhận 15 phút học', {description: 'Chuỗi và bảng tiến độ của bạn vừa được cập nhật.'});
  };

  return <AppShell>
    <section className="study-hero">
      <span><data.icon size={27}/></span>
      <div><p className="page-kicker">{data.kicker}</p><h1>{data.title}</h1><p>{data.description}</p></div>
      <img src={data.image} alt={data.imageAlt} width="1440" height="810" decoding="async" fetchPriority="high"/>
    </section>
    <div className="study-summary">
      <article><span><TrendingUp size={20}/></span><div><small>TIẾN ĐỘ TUẦN</small><b>68%</b></div></article>
      <article><span><CheckCircle2 size={20}/></span><div><small>ĐÃ HOÀN THÀNH</small><b>12 bài</b></div></article>
      <article><span><Target size={20}/></span><div><small>ĐỘ CHÍNH XÁC</small><b>76%</b></div></article>
    </div>
    <section className="dashboard-section">
      <div className="section-title-row"><div><p className="section-kicker">DANH SÁCH BÀI HỌC</p><h2>Chọn nội dung để bắt đầu</h2></div></div>
      <div className="study-card-grid">
        {data.modules.map((module, index) => <StudyModuleCard key={module.title} module={module} index={index} icon={data.icon} onComplete={completeSession}/>)}
      </div>
    </section>
    <div className="study-note"><CheckCircle2/><p><b>Mẹo nhỏ:</b> Học đều 15–20 phút mỗi ngày hiệu quả hơn một phiên học quá dài. Kết quả được lưu vào trang <Link to="/progress">Tiến độ</Link>.</p></div>
  </AppShell>;
}
