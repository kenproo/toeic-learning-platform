import {useState} from 'react';
import {useMutation} from '@tanstack/react-query';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {ArrowLeft, CheckCircle2, Eye, EyeOff, KeyRound, LockKeyhole, Mail, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import {authApi} from '../api/authApi';
import {normalizeApiError} from '../../../shared/api/normalizeApiError';

const emailSchema = z.object({email: z.string().email('Email không đúng định dạng')});
const resetSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Mã xác thực phải gồm 6 chữ số'),
  newPassword: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự'),
  confirmPassword: z.string(),
}).refine((values) => values.newPassword === values.confirmPassword, {path: ['confirmPassword'], message: 'Mật khẩu xác nhận chưa khớp'});
type EmailValues = z.infer<typeof emailSchema>;
type ResetValues = z.infer<typeof resetSchema>;

export function ForgotPasswordPage() {
  const [step, setStep] = useState<'email'|'reset'|'success'>('email');
  const [email, setEmail] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const emailForm = useForm<EmailValues>({resolver: zodResolver(emailSchema)});
  const resetForm = useForm<ResetValues>({resolver: zodResolver(resetSchema)});
  const forgotMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => {
      setEmail(emailForm.getValues('email').trim().toLowerCase());
      setError('');
      setStep('reset');
    },
    onError: (caught) => setError(normalizeApiError(caught).message),
  });
  const resetMutation = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {setError(''); setStep('success');},
    onError: (caught) => setError(normalizeApiError(caught).message),
  });

  return <main className="auth-page recovery-page">
    <Link className="auth-back" to="/login"><ArrowLeft size={16}/> Về trang đăng nhập</Link>
    <section className="auth-panel recovery-panel">
      <div className="auth-aside recovery-aside">
        <Link to="/" className="brand">TOEIC <em>Master</em></Link>
        <div><p className="eyebrow">KHÔI PHỤC AN TOÀN</p><h1>Lấy lại nhịp học của bạn.</h1><p>Mã đặt lại mật khẩu chỉ có hiệu lực trong thời gian ngắn và mọi phiên đăng nhập cũ sẽ bị thu hồi.</p></div>
        <ul><li><ShieldCheck/> Mã bảo mật 6 chữ số</li><li><CheckCircle2/> Hết hạn tự động sau 10 phút</li><li><CheckCircle2/> Không tiết lộ email đã đăng ký</li></ul>
      </div>
      <div className="auth-card recovery-card">
        {step === 'email' && <>
          <div className="recovery-icon"><KeyRound size={25}/></div>
          <div className="auth-card-head"><p className="eyebrow">QUÊN MẬT KHẨU</p><h2>Tìm tài khoản của bạn</h2><p>Nhập email đã dùng để đăng ký. Nếu tài khoản tồn tại, chúng tôi sẽ gửi mã đặt lại mật khẩu.</p></div>
          <form onSubmit={emailForm.handleSubmit((values) => {setError(''); forgotMutation.mutate(values.email);})}>
            <label className="auth-field"><span>Email</span><div className="input-wrap"><Mail size={18}/><input autoFocus type="email" autoComplete="email" placeholder="name@example.com" {...emailForm.register('email')}/></div>{emailForm.formState.errors.email && <small>{emailForm.formState.errors.email.message}</small>}</label>
            {error && <p className="form-error">{error}</p>}
            <button className="auth-submit" disabled={forgotMutation.isPending}>{forgotMutation.isPending ? 'Đang gửi…' : 'Gửi mã đặt lại mật khẩu'}</button>
          </form>
        </>}

        {step === 'reset' && <>
          <div className="recovery-icon"><Mail size={25}/></div>
          <div className="auth-card-head"><p className="eyebrow">KIỂM TRA EMAIL</p><h2>Nhập mã và mật khẩu mới</h2><p>Nếu <strong>{email}</strong> thuộc một tài khoản, mã 6 số đã được gửi tới hộp thư.</p></div>
          <form onSubmit={resetForm.handleSubmit((values) => {
            setError('');
            resetMutation.mutate({email, code: values.code, newPassword: values.newPassword});
          })}>
            <label className="verification-code-field"><span>Mã xác thực</span><input autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" {...resetForm.register('code', {onChange: (event) => {event.target.value = event.target.value.replace(/\D/g, '').slice(0, 6);}})}/>{resetForm.formState.errors.code && <small>{resetForm.formState.errors.code.message}</small>}</label>
            <label className="auth-field"><span>Mật khẩu mới</span><div className="input-wrap"><LockKeyhole size={18}/><input type={visible ? 'text' : 'password'} autoComplete="new-password" placeholder="Ít nhất 8 ký tự" {...resetForm.register('newPassword')}/><button type="button" className="password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div>{resetForm.formState.errors.newPassword && <small>{resetForm.formState.errors.newPassword.message}</small>}</label>
            <label className="auth-field"><span>Xác nhận mật khẩu</span><div className="input-wrap"><LockKeyhole size={18}/><input type={visible ? 'text' : 'password'} autoComplete="new-password" placeholder="Nhập lại mật khẩu" {...resetForm.register('confirmPassword')}/></div>{resetForm.formState.errors.confirmPassword && <small>{resetForm.formState.errors.confirmPassword.message}</small>}</label>
            {error && <p className="form-error">{error}</p>}
            <button className="auth-submit" disabled={resetMutation.isPending}>{resetMutation.isPending ? 'Đang cập nhật…' : 'Đặt lại mật khẩu'}</button>
          </form>
          <button type="button" className="recovery-secondary" onClick={() => {setStep('email'); setError('');}}>Dùng email khác</button>
        </>}

        {step === 'success' && <div className="recovery-success">
          <span><CheckCircle2 size={30}/></span>
          <div className="auth-card-head"><p className="eyebrow">HOÀN TẤT</p><h2>Mật khẩu đã được cập nhật</h2><p>Bạn có thể đăng nhập bằng mật khẩu mới. Các refresh token cũ đã bị thu hồi.</p></div>
          <Link className="auth-submit" to="/login">Trở lại đăng nhập</Link>
        </div>}
      </div>
    </section>
  </main>;
}
