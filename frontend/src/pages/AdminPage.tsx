import {useRef, useState} from 'react';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {BarChart3, CheckCircle2, Clock3, FileJson2, FileUp, GraduationCap, LayoutDashboard, RefreshCw, Send, UploadCloud} from 'lucide-react';
import {toast} from 'sonner';
import {AppShell} from '../shared/components/AppShell';
import {normalizeApiError} from '../shared/api/normalizeApiError';
import {adminApi, type AdminExam} from '../features/admin/api/adminApi';

const example = `{
  "exams": [
    {
      "title": "TOEIC Practice Test 01",
      "description": "Đề luyện đủ 7 Part.",
      "examType": "FULL_TEST",
      "durationMinutes": 120,
      "totalQuestions": 200,
      "status": "DRAFT"
    }
  ]
}`;

function StatusPill({status}: {status: string}) {
  return <span className={`admin-status status-${status.toLowerCase()}`}>{status === 'PUBLISHED' ? 'Đã xuất bản' : status === 'DRAFT' ? 'Bản nháp' : status}</span>;
}

function RecentExam({exam}: {exam: AdminExam}) {
  return <article className="admin-recent-exam"><span><GraduationCap size={18}/></span><div><b>{exam.title}</b><small>{exam.examType.replace('_', ' ')} · {exam.totalQuestions} câu · {exam.durationMinutes} phút</small></div><StatusPill status={exam.status}/></article>;
}

export function AdminPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const publicPackageRef = useRef<HTMLInputElement>(null);
  const adminPackageRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File>();
  const [publicPackage, setPublicPackage] = useState<File>();
  const [adminPackage, setAdminPackage] = useState<File>();
  const [error, setError] = useState('');
  const dashboard = useQuery({queryKey: ['admin-dashboard'], queryFn: adminApi.dashboard});
  const importer = useMutation({
    mutationFn: adminApi.importExams,
    onSuccess: (result) => {
      setFile(undefined); setError('');
      if (fileRef.current) fileRef.current.value = '';
      queryClient.invalidateQueries({queryKey: ['admin-dashboard']});
      toast.success(`Đã import ${result.importedCount} đề thi vào cơ sở dữ liệu.`);
    },
    onError: (caught) => setError(normalizeApiError(caught).message),
  });
  const etsImporter = useMutation({
    mutationFn: () => adminApi.importEtsPackage(publicPackage!, adminPackage!),
    onSuccess: (result) => {
      setPublicPackage(undefined); setAdminPackage(undefined); setError('');
      if (publicPackageRef.current) publicPackageRef.current.value = '';
      if (adminPackageRef.current) adminPackageRef.current.value = '';
      queryClient.invalidateQueries({queryKey: ['admin-dashboard']});
      toast.success(`Đã import ${result.testId}: ${result.questionCount} câu và ${result.solutionCount} đáp án.`);
    },
    onError: (caught) => setError(normalizeApiError(caught).message),
  });
  const data = dashboard.data;
  const pickFile = (selected?: File) => {
    setError('');
    if (!selected) return;
    if (!selected.name.toLowerCase().endsWith('.json')) { setFile(undefined); setError('Chỉ nhận file JSON (.json).'); return; }
    if (selected.size > 5 * 1024 * 1024) { setFile(undefined); setError('File import không được vượt quá 5 MB.'); return; }
    setFile(selected);
  };
  const pickPackage = (selected: File | undefined, target: 'public' | 'admin') => {
    setError('');
    if (!selected) return;
    if (!selected.name.toLowerCase().endsWith('.zip')) { setError('Gói ETS phải là file ZIP (.zip).'); return; }
    if (selected.size > 55 * 1024 * 1024) { setError('Mỗi gói ETS không được vượt quá 55 MB.'); return; }
    if (target === 'public') setPublicPackage(selected); else setAdminPackage(selected);
  };

  return <AppShell>
    <section className="admin-heading">
      <div><p className="page-kicker"><LayoutDashboard size={14}/> KHU VỰC QUẢN TRỊ</p><h1>Vận hành ngân hàng đề thi</h1><p>Theo dõi nội dung và nhập đề thi hàng loạt từ máy tính của bạn.</p></div>
      <button className="button button-soft" onClick={() => dashboard.refetch()} disabled={dashboard.isFetching}><RefreshCw size={17}/> Làm mới</button>
    </section>
    <section className="admin-metric-grid" aria-label="Tổng quan đề thi">
      <article><span className="admin-metric-icon cyan"><FileJson2 size={21}/></span><small>TỔNG ĐỀ THI</small><strong>{data?.totalExams ?? '—'}</strong><p>Đang lưu trong hệ thống</p></article>
      <article><span className="admin-metric-icon green"><CheckCircle2 size={21}/></span><small>ĐÃ XUẤT BẢN</small><strong>{data?.publishedExams ?? '—'}</strong><p>Sẵn sàng cho học viên</p></article>
      <article><span className="admin-metric-icon violet"><FileUp size={21}/></span><small>BẢN NHÁP</small><strong>{data?.draftExams ?? '—'}</strong><p>Chờ kiểm duyệt nội dung</p></article>
      <article><span className="admin-metric-icon orange"><BarChart3 size={21}/></span><small>NHỊP VẬN HÀNH</small><strong>{data?.recentExams.length ?? 0}</strong><p>Đề mới nhất hiển thị</p></article>
    </section>
    <section className="admin-workspace">
      <article className="admin-import-card">
        <div className="admin-card-title"><span><UploadCloud size={21}/></span><div><p className="section-kicker">NHẬP DỮ LIỆU</p><h2>Import đề thi từ file JSON</h2></div></div>
        <p className="admin-card-intro">Mỗi file chứa tối đa 100 đề thi, dung lượng không quá 5 MB. Slug tự tạo từ tiêu đề khi chưa cung cấp.</p>
        <input ref={fileRef} className="sr-only" type="file" accept="application/json,.json" onChange={(event) => pickFile(event.target.files?.[0])}/>
        <button type="button" className={`admin-dropzone${file ? ' has-file' : ''}`} onClick={() => fileRef.current?.click()}><span>{file ? <FileJson2 size={28}/> : <UploadCloud size={28}/>}</span><div><b>{file ? file.name : 'Chọn file JSON từ máy tính'}</b><small>{file ? `${Math.ceil(file.size / 1024)} KB · sẵn sàng import` : 'Kéo thả hoặc nhấn để chọn file'}</small></div><FileUp size={18}/></button>
        {error && <p className="admin-form-error">{error}</p>}
        <button className="button admin-import-button" disabled={!file || importer.isPending} onClick={() => file && importer.mutate(file)}>{importer.isPending ? <><RefreshCw className="spin" size={17}/> Đang ghi dữ liệu…</> : <><Send size={17}/> Import vào cơ sở dữ liệu</>}</button>
      </article>
      <article className="admin-format-card">
        <div className="admin-card-title"><span><FileJson2 size={21}/></span><div><p className="section-kicker">ĐỊNH DẠNG FILE</p><h2>Mẫu JSON hỗ trợ</h2></div></div>
        <pre>{example}</pre><p><Clock3 size={16}/><span><b>Gợi ý:</b> đặt <code>status</code> là <code>DRAFT</code> để kiểm tra trước khi xuất bản.</span></p>
      </article>
    </section>
    <section className="admin-ets-card">
      <div className="admin-card-title"><span><GraduationCap size={21}/></span><div><p className="section-kicker">GÓI ETS CHUYÊN DỤNG</p><h2>Import ETS Reading với đáp án tách riêng</h2></div></div>
      <p className="admin-card-intro">Chọn đúng gói public và gói admin/extraction cùng một test. Backend sẽ chỉ dùng gói admin để lưu đáp án bảo mật.</p>
      <div className="admin-ets-files">
        <input ref={publicPackageRef} className="sr-only" type="file" accept=".zip,application/zip" onChange={(event) => pickPackage(event.target.files?.[0], 'public')}/>
        <button type="button" className={`admin-dropzone${publicPackage ? ' has-file' : ''}`} onClick={() => publicPackageRef.current?.click()}><span><FileJson2 size={25}/></span><div><b>{publicPackage?.name ?? 'Gói public ZIP'}</b><small>{publicPackage ? `${Math.ceil(publicPackage.size / 1024 / 1024)} MB` : 'Có data/test, questions, passage sets'}</small></div><FileUp size={18}/></button>
        <input ref={adminPackageRef} className="sr-only" type="file" accept=".zip,application/zip" onChange={(event) => pickPackage(event.target.files?.[0], 'admin')}/>
        <button type="button" className={`admin-dropzone${adminPackage ? ' has-file' : ''}`} onClick={() => adminPackageRef.current?.click()}><span><FileJson2 size={25}/></span><div><b>{adminPackage?.name ?? 'Gói admin / extraction ZIP'}</b><small>{adminPackage ? `${Math.ceil(adminPackage.size / 1024 / 1024)} MB` : 'Có test và solutions (đáp án)'}</small></div><FileUp size={18}/></button>
      </div>
      <button className="button admin-import-button" disabled={!publicPackage || !adminPackage || etsImporter.isPending} onClick={() => etsImporter.mutate()}>{etsImporter.isPending ? <><RefreshCw className="spin" size={17}/> Đang xác thực và lưu gói ETS…</> : <><Send size={17}/> Import gói ETS vào MongoDB</>}</button>
    </section>
    <section className="admin-recent-section">
      <div className="section-title-row"><div><p className="section-kicker">HOẠT ĐỘNG GẦN ĐÂY</p><h2>Đề thi mới thêm</h2></div></div>
      {dashboard.isError ? <div className="admin-empty">Không thể tải số liệu quản trị. Hãy kiểm tra lại quyền admin hoặc backend.</div>
        : data?.recentExams.length ? <div className="admin-recent-list">{data.recentExams.map((exam) => <RecentExam key={exam.id} exam={exam}/>)}</div>
          : <div className="admin-empty"><FileJson2 size={21}/><div><b>Chưa có đề thi nào</b><p>Import file JSON đầu tiên để khởi tạo ngân hàng đề thi.</p></div></div>}
    </section>
  </AppShell>;
}
