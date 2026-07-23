import {ArrowRight, Play, type LucideIcon} from 'lucide-react';
import type {StudyModule} from '../studyCatalog';

export function StudyModuleCard({module, index, icon: Icon, onComplete}: {
  module: StudyModule;
  index: number;
  icon: LucideIcon;
  onComplete: () => void;
}) {
  const started = module.progress > 0;
  return <article className="study-card">
    <div className="study-card-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon size={21}/></div>
    <h3>{module.title}</h3>
    <p>{module.meta}</p>
    <div className="study-progress" role="progressbar" aria-label={`Tiến độ ${module.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={module.progress}>
      <i style={{width: `${module.progress}%`}}/>
    </div>
    <button type="button" onClick={onComplete}>
      <Play size={15} fill="currentColor"/> {started ? 'Tiếp tục · 15 phút' : 'Bắt đầu · 15 phút'} <ArrowRight size={15}/>
    </button>
  </article>;
}
