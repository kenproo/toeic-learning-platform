import {LoaderCircle, ShieldCheck, Zap} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {runtimeConfig} from '../../../shared/config/runtimeConfig';

declare global {
  interface Window {
    google?: {accounts: {id: {
      initialize: (config: {client_id: string; callback: (response: {credential: string}) => void}) => void;
      renderButton: (element: HTMLElement, config: Record<string, string|number>) => void;
    }}};
  }
}

let googleScriptPromise: Promise<void> | undefined;

function loadGoogleIdentity() {
  if (window.google) return Promise.resolve();
  if (googleScriptPromise) return googleScriptPromise;

  googleScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-google-identity]');
    if (existing) {
      existing.addEventListener('load', () => resolve(), {once: true});
      existing.addEventListener('error', () => reject(new Error('Google Identity Services failed to load')), {once: true});
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleIdentity = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Google Identity Services failed to load'));
    document.head.appendChild(script);
  });

  return googleScriptPromise;
}

type GoogleSignInButtonProps = {
  onCredential: (credential: string) => void;
  disabled?: boolean;
  mode?: 'login' | 'register';
  error?: string;
};

export function GoogleSignInButton({onCredential, disabled, mode = 'login', error}: GoogleSignInButtonProps) {
  const container = useRef<HTMLDivElement>(null);
  const credentialCallback = useRef(onCredential);
  const disabledRef = useRef(disabled);
  const [status, setStatus] = useState<'idle'|'loading'|'error'>('idle');
  const clientId = runtimeConfig.googleClientId;

  credentialCallback.current = onCredential;
  disabledRef.current = disabled;

  useEffect(() => {
    if (!clientId || !container.current) return;
    let cancelled = false;
    setStatus('loading');

    loadGoogleIdentity().then(() => {
      if (cancelled || !window.google || !container.current) return;
      container.current.innerHTML = '';
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: ({credential}) => {
          if (!disabledRef.current) credentialCallback.current(credential);
        },
      });
      window.google.accounts.id.renderButton(container.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text: mode === 'register' ? 'signup_with' : 'continue_with',
        logo_alignment: 'left',
        width: Math.min(400, Math.floor(container.current.clientWidth)),
      });
      setStatus('idle');
    }).catch(() => {
      if (!cancelled) setStatus('error');
    });

    return () => {
      cancelled = true;
    };
  }, [clientId, mode]);

  const label = mode === 'register' ? 'Đăng ký nhanh bằng Google' : 'Đăng nhập nhanh bằng Google';

  return (
    <section className="google-fast-track" aria-labelledby="google-fast-title">
      <div className="google-fast-heading">
        <span><Zap size={17}/></span>
        <div>
          <h3 id="google-fast-title">{label}</h3>
          <p>Một chạm, không cần ghi nhớ thêm mật khẩu.</p>
        </div>
        <small><ShieldCheck size={13}/> Bảo mật</small>
      </div>

      {!clientId ? (
        <div className="google-ready">
          <button type="button" className="google-ready-button" disabled aria-describedby="google-setup-note">
            <span className="google-g" aria-hidden="true">G</span>
            <b>Tiếp tục với Google</b>
            <small>Sắp có</small>
          </button>
          <p id="google-setup-note">Đăng nhập Google sẽ hoạt động ngay sau khi cấu hình OAuth.</p>
        </div>
      ) : status === 'error' ? (
        <div className="google-ready">
          <button type="button" className="google-ready-button" onClick={() => window.location.reload()}>
            <span className="google-g" aria-hidden="true">G</span>
            <b>Thử kết nối lại Google</b>
          </button>
          <p>Không tải được dịch vụ đăng nhập Google.</p>
        </div>
      ) : (
        <div className={`google-signin ${disabled ? 'is-disabled' : ''}`} aria-label={label} aria-busy={status === 'loading' || disabled}>
          {(status === 'loading' || disabled) && (
            <div className="google-loading">
              <LoaderCircle size={18}/>
              {disabled ? 'Đang đăng nhập…' : 'Đang kết nối Google…'}
            </div>
          )}
          <div className="google-button-slot" ref={container}/>
        </div>
      )}

      {error && <p className="form-error auth-google-error" role="alert">{error}</p>}
    </section>
  );
}
