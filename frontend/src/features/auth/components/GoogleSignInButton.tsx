import {LoaderCircle} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';

declare global {
  interface Window {
    google?: {accounts: {id: {
      initialize: (config: {client_id: string; callback: (response: {credential: string}) => void}) => void;
      renderButton: (element: HTMLElement, config: Record<string, string|number>) => void;
    }}};
  }
}

export function GoogleSignInButton({onCredential, disabled}: {onCredential: (credential: string) => void; disabled?: boolean}) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle'|'loading'|'error'>('idle');
  const [showSetupHint, setShowSetupHint] = useState(false);
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;

  useEffect(() => {
    if (!clientId || !container.current) return;
    setStatus('loading');
    const render = () => {
      if (!window.google || !container.current) return;
      container.current.innerHTML = '';
      window.google.accounts.id.initialize({client_id: clientId, callback: ({credential}) => onCredential(credential)});
      window.google.accounts.id.renderButton(container.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text: 'continue_with',
        logo_alignment: 'left',
        width: Math.min(360, container.current.clientWidth),
      });
      setStatus('idle');
    };
    const existing = document.querySelector<HTMLScriptElement>('script[data-google-identity]');
    if (existing) {
      if (window.google) render();
      else existing.addEventListener('load', render, {once: true});
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleIdentity = 'true';
    script.onload = render;
    script.onerror = () => setStatus('error');
    document.head.appendChild(script);
  }, [clientId, onCredential]);

  if (!clientId) return <div className="google-ready">
    <button type="button" className="google-ready-button" onClick={() => setShowSetupHint(true)}>
      <span className="google-g" aria-hidden="true">G</span>
      <b>Tiếp tục với Google</b>
      <small>Sẵn sàng tích hợp</small>
    </button>
    {showSetupHint && <p id="google-setup-hint">Thêm <code>VITE_GOOGLE_CLIENT_ID</code> để kích hoạt đăng nhập Google.</p>}
  </div>;

  if (status === 'error') return <div className="google-ready">
    <button type="button" className="google-ready-button" onClick={() => window.location.reload()}>
      <span className="google-g" aria-hidden="true">G</span><b>Thử lại với Google</b>
    </button>
    <p>Không tải được Google Identity Services.</p>
  </div>;

  return <div className={`google-signin ${disabled ? 'is-disabled' : ''}`} aria-label="Đăng nhập bằng Google">
    {status === 'loading' && <div key="loading" className="google-loading"><LoaderCircle size={18}/> Đang kết nối Google…</div>}
    <div key="google-button" ref={container}/>
  </div>;
}
