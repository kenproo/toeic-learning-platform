import {useCallback, useEffect, useState, type ReactNode} from 'react';
import {useMutation} from '@tanstack/react-query';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  TestTube2,
  UserRound,
} from 'lucide-react';
import {Link, useNavigate} from 'react-router-dom';
import {toast} from 'sonner';
import {authApi} from '../api/authApi';
import type {AuthResponse} from '../model/auth.types';
import {useAuthStore} from '../../../app/store/authStore';
import {normalizeApiError} from '../../../shared/api/normalizeApiError';
import {GoogleSignInButton} from '../components/GoogleSignInButton';
import {DEMO_USER} from '../../demo/demoData';

const registerSchema = z.object({
  fullName: z.string().min(1, 'Vui lòng nhập họ tên'),
  email: z.string().email('Email không đúng định dạng'),
  password: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự'),
});
type AuthValues = {fullName: string; email: string; password: string};

function Field({label, icon, children, error}: {label: string; icon: ReactNode; children: ReactNode; error?: string}) {
  return <label className="auth-field"><span>{label}</span><div className="input-wrap">{icon}{children}</div>{error && <small>{error}</small>}</label>;
}

function AuthForm({register}: {register?: boolean}) {
  const nav = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const setDemoSession = useAuthStore((state) => state.setDemoSession);
  const [error, setError] = useState('');
  const [googleError, setGoogleError] = useState('');
  const [visible, setVisible] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);
  const form = useForm<AuthValues>({resolver: zodResolver(registerSchema)});

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setInterval(() => setResendSeconds((seconds) => Math.max(0, seconds - 1)), 1_000);
    return () => window.clearInterval(timer);
  }, [resendSeconds]);

  const saveSession = useCallback((data: AuthResponse) => {
    setSession(data);
    nav(data.user.roles.includes('ADMIN') ? '/admin' : '/');
  }, [nav, setSession]);

  const applyError = (caught: unknown) => {
    const normalized = normalizeApiError(caught);
    setError(normalized.message);
    Object.entries(normalized.fieldErrors ?? {}).forEach(([key, value]) => form.setError(key as keyof AuthValues, {message: value}));
  };

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      setError('');
      setVerificationEmail(data.email);
      setResendSeconds(60);
    },
    onError: applyError,
  });
  const verifyMutation = useMutation({
    mutationFn: authApi.verifyEmail,
    onSuccess: (data) => {
      toast.success('Email đã được xác thực');
      saveSession(data);
    },
    onError: (caught) => setError(normalizeApiError(caught).message),
  });
  const resendMutation = useMutation({
    mutationFn: authApi.resendVerification,
    onSuccess: () => {
      setError('');
      setResendSeconds(60);
      toast.success('Đã gửi mã xác thực mới');
    },
    onError: (caught) => setError(normalizeApiError(caught).message),
  });
  const googleMutation = useMutation({
    mutationFn: authApi.google,
    onSuccess: saveSession,
    onError: (caught) => setGoogleError(normalizeApiError(caught).message),
  });
  const handleGoogle = useCallback((credential: string) => {
    setGoogleError('');
    googleMutation.mutate(credential);
  }, [googleMutation]);

  const handleDemoLogin = () => {
    setDemoSession(DEMO_USER);
    toast.success('Đã mở tài khoản demo', {description: 'Dashboard đã có sẵn dữ liệu mẫu để bạn trải nghiệm.'});
    nav('/');
  };


  const submitRegistration = (values: AuthValues) => {
    setError('');
    registerMutation.mutate(values);
  };
  const isPending = registerMutation.isPending || googleMutation.isPending;

  return <main className="auth-page">
    <Link className="auth-back" to="/"><ArrowLeft size={16}/> Về trang chủ</Link>
    <section className="auth-panel">
      <div className="auth-aside">
        <Link to="/" className="brand">TOEIC <em>Master</em></Link>
        <div>
          <p className="eyebrow">HỌC HIỆU QUẢ MỖI NGÀY</p>
          <h1>{register ? 'Bắt đầu hành trình chinh phục TOEIC.' : 'Sẵn sàng cho một bước tiến mới?'}</h1>
          <p>Luyện đúng kỹ năng, theo dõi sự tiến bộ và chạm gần hơn tới mục tiêu của bạn.</p>
        </div>
        <ul>
          <li><CheckCircle2/> Luyện đề sát format TOEIC</li>
          <li><CheckCircle2/> Phân tích kết quả theo từng Part</li>
          <li><CheckCircle2/> Bảo vệ tài khoản bằng xác thực email</li>
        </ul>
      </div>

      <div className={`auth-card ${!register ? 'auth-google-only' : ''}`}>
        {verificationEmail ? <div className="verification-step">
          <div className="verification-icon"><MailCheck size={28}/><i><ShieldCheck size={13}/></i></div>
          <div className="auth-card-head">
            <p className="eyebrow">XÁC THỰC EMAIL</p>
            <h2>Kiểm tra hộp thư của bạn</h2>
            <p>Mã gồm 6 chữ số đã được gửi tới <strong>{verificationEmail}</strong>. Mã có hiệu lực trong 10 phút.</p>
          </div>
          <form onSubmit={(event) => {
            event.preventDefault();
            if (verificationCode.length === 6) verifyMutation.mutate({email: verificationEmail, code: verificationCode});
          }}>
            <label className="verification-code-field">
              <span>Mã xác thực</span>
              <input
                autoFocus
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={verificationCode}
                onChange={(event) => {
                  setError('');
                  setVerificationCode(event.target.value.replace(/\D/g, '').slice(0, 6));
                }}
                placeholder="000000"
                aria-label="Mã xác thực gồm 6 chữ số"
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="auth-submit" disabled={verificationCode.length !== 6 || verifyMutation.isPending}>
              {verifyMutation.isPending ? 'Đang xác thực…' : 'Xác thực và đăng nhập'}
            </button>
          </form>
          <div className="verification-actions">
            <button type="button" onClick={() => resendMutation.mutate(verificationEmail)} disabled={resendSeconds > 0 || resendMutation.isPending}>
              <RefreshCw size={14}/> {resendSeconds > 0 ? `Gửi lại sau ${resendSeconds}s` : 'Gửi lại mã'}
            </button>
            <button type="button" onClick={() => {setVerificationEmail(''); setVerificationCode(''); setError('');}}>Đổi email</button>
          </div>
        </div> : <>
          <div className="auth-card-head">
            <p className="eyebrow">{register ? 'THAM GIA CÙNG CHÚNG TÔI' : 'ĐĂNG NHẬP TÀI KHOẢN'}</p>
            <h2>{register ? 'Tạo tài khoản mới' : 'Đăng nhập trong một chạm'}</h2>
            <p>{register ? 'Tài khoản sẽ được kích hoạt sau khi xác thực email.' : 'Dùng tài khoản Google để tiếp tục lộ trình TOEIC ngay lập tức.'}</p>
          </div>
          <GoogleSignInButton
            onCredential={handleGoogle}
            disabled={isPending}
            mode={register ? 'register' : 'login'}
            error={googleError}
          />
          {!register && <>
            <div className="auth-divider"><span>hoặc trải nghiệm ngay</span></div>
            <button type="button" className="demo-account-button" onClick={handleDemoLogin}>
              <span><TestTube2 size={20}/></span>
              <div><b>Dùng tài khoản demo</b><small>Có sẵn kết quả và tiến độ học mẫu</small></div>
              <ArrowRight size={18}/>
            </button>
          </>}
          {register ? <>
            <div className="auth-divider"><span>hoặc đăng ký bằng email</span></div>
            <form onSubmit={form.handleSubmit(submitRegistration)}>
            <Field label="Họ và tên" icon={<UserRound size={18}/>} error={form.formState.errors.fullName?.message}>
              <input autoComplete="name" placeholder="Nhập họ và tên" {...form.register('fullName')}/>
            </Field>
            <Field label="Email" icon={<Mail size={18}/>} error={form.formState.errors.email?.message}>
              <input type="email" autoComplete="email" placeholder="name@example.com" {...form.register('email')}/>
            </Field>
            <Field label="Mật khẩu" icon={<LockKeyhole size={18}/>} error={form.formState.errors.password?.message}>
              <input type={visible ? 'text' : 'password'} autoComplete="new-password" placeholder="Nhập mật khẩu" {...form.register('password')}/>
              <button type="button" className="password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
            </Field>
            {error && <p className="form-error">{error}</p>}
            <button className="auth-submit" disabled={isPending}>{isPending ? 'Đang xử lý…' : 'Gửi mã xác thực'}</button>
            </form>
            <p className="auth-switch">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
          </> : <div className="google-only-note">
            <ShieldCheck size={17}/>
            <p>TOEIC Master chỉ nhận thông tin cơ bản từ Google để xác thực tài khoản. Bạn không cần nhập hoặc lưu thêm mật khẩu.</p>
          </div>}
        </>}
      </div>
    </section>
  </main>;
}

export const LoginPage = () => <AuthForm/>;
export const RegisterPage = () => <AuthForm register/>;
