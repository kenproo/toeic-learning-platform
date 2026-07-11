import {useMutation} from '@tanstack/react-query';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import {ArrowLeft,CheckCircle2,Eye,EyeOff,LockKeyhole,Mail,UserRound} from 'lucide-react';
import {Link,useNavigate} from 'react-router-dom';
import {authApi} from '../api/authApi';
import {useAuthStore} from '../../../app/store/authStore';
import {normalizeApiError} from '../../../shared/api/normalizeApiError';
import {useState,type ReactNode} from 'react';

const loginSchema=z.object({email:z.string().email('Email không đúng định dạng'),password:z.string().min(1,'Vui lòng nhập mật khẩu')});
const registerSchema=loginSchema.extend({fullName:z.string().min(1,'Vui lòng nhập họ tên'),password:z.string().min(8,'Mật khẩu phải có ít nhất 8 ký tự')});
type AuthValues={fullName?:string;email:string;password:string};

function Field({label,icon,children,error}:{label:string;icon:ReactNode;children:ReactNode;error?:string}){return <label className="auth-field"><span>{label}</span><div className="input-wrap">{icon}{children}</div>{error&&<small>{error}</small>}</label>}
function AuthForm({register}:{register?:boolean}){
 const nav=useNavigate(),setSession=useAuthStore(s=>s.setSession),[error,setError]=useState(''),[visible,setVisible]=useState(false);
 const form=useForm<AuthValues>({resolver:zodResolver(register?registerSchema:loginSchema)});
 const mutation=useMutation({mutationFn:(values:AuthValues)=>register?authApi.register(values as Required<AuthValues>):authApi.login(values),onSuccess:data=>{sessionStorage.setItem('toeic_refresh_token',data.refreshToken);sessionStorage.setItem('toeic_permissions',JSON.stringify(data.user.permissions));setSession(data.accessToken,data.user);nav('/');},onError:e=>{const normalized=normalizeApiError(e);setError(normalized.message);Object.entries(normalized.fieldErrors??{}).forEach(([key,value])=>form.setError(key as keyof AuthValues,{message:value}));}});
 const title=register?'Tạo tài khoản mới':'Chào mừng trở lại';
 return <main className="auth-page"><Link className="auth-back" to="/"><ArrowLeft size={16}/> Về trang chủ</Link><section className="auth-panel"><div className="auth-aside"><Link to="/" className="brand">TOEIC <em>Master</em></Link><div><p className="eyebrow">HỌC HIỆU QUẢ MỖI NGÀY</p><h1>{register?'Bắt đầu hành trình chinh phục TOEIC.':'Sẵn sàng cho một bước tiến mới?'}</h1><p>Luyện đúng kỹ năng, theo dõi sự tiến bộ và chạm gần hơn tới mục tiêu của bạn.</p></div><ul><li><CheckCircle2/> Luyện đề sát format TOEIC</li><li><CheckCircle2/> Phân tích kết quả theo từng Part</li><li><CheckCircle2/> Lưu lại hành trình của bạn</li></ul></div><div className="auth-card"><div className="auth-card-head"><p className="eyebrow">{register?'THAM GIA CÙNG CHÚNG TÔI':'ĐĂNG NHẬP TÀI KHOẢN'}</p><h2>{title}</h2><p>{register?'Chỉ mất một phút để thiết lập lộ trình của riêng bạn.':'Tiếp tục lộ trình luyện tập TOEIC của bạn.'}</p></div><form onSubmit={form.handleSubmit(values=>mutation.mutate(values))}>{register&&<Field label="Họ và tên" icon={<UserRound size={18}/>} error={form.formState.errors.fullName?.message}><input autoComplete="name" placeholder="Nhập họ và tên" {...form.register('fullName')}/></Field>}<Field label="Email" icon={<Mail size={18}/>} error={form.formState.errors.email?.message}><input type="email" autoComplete="email" placeholder="name@example.com" {...form.register('email')}/></Field><Field label="Mật khẩu" icon={<LockKeyhole size={18}/>} error={form.formState.errors.password?.message}><input type={visible?'text':'password'} autoComplete={register?'new-password':'current-password'} placeholder="Nhập mật khẩu" {...form.register('password')}/><button type="button" className="password-toggle" onClick={()=>setVisible(!visible)} aria-label={visible?'Ẩn mật khẩu':'Hiện mật khẩu'}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></Field>{!register&&<Link className="forgot-link" to="/login">Quên mật khẩu?</Link>}{error&&<p className="form-error">{error}</p>}<button className="auth-submit" disabled={mutation.isPending}>{mutation.isPending?'Đang xử lý…':register?'Tạo tài khoản':'Đăng nhập'}</button></form><p className="auth-switch">{register?'Đã có tài khoản?':'Chưa có tài khoản?'} <Link to={register?'/login':'/register'}>{register?'Đăng nhập':'Đăng ký ngay'}</Link></p></div></section></main>
}
export const LoginPage=()=> <AuthForm/>;
export const RegisterPage=()=> <AuthForm register/>;
