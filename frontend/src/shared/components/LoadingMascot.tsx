import catMascot from '../../assets/green-cat-loader.webp';

export function LoadingMascot({label = 'Đang chuẩn bị bài học...'}: {label?: string}) {
  return (
    <div className="loading-mascot" role="status" aria-live="polite">
      <div className="cat-loader-art">
        <span className="cat-loader-orbit"/>
        <img src={catMascot} alt="" width="320" height="320" decoding="async"/>
      </div>
      <strong>{label}</strong>
      <div className="loading-dots" aria-hidden="true"><i/><i/><i/></div>
    </div>
  );
}
