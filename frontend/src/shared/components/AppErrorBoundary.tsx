import {Component, type ErrorInfo, type ReactNode} from 'react';
import catMascot from '../../assets/green-cat-loader.webp';

type Props = {children: ReactNode};
type State = {error?: Error};

export class AppErrorBoundary extends Component<Props, State> {
  state: State = {};

  static getDerivedStateFromError(error: Error): State {
    return {error};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[TOEIC Master] Render exception', error, info.componentStack);
  }

  private reset = () => {
    this.setState({error: undefined});
    window.location.assign('/');
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="fatal-error">
        <img src={catMascot} alt="Mèo xanh đang giữ sách" width="320" height="320"/>
        <p className="page-kicker">ĐÃ CÓ SỰ CỐ</p>
        <h1>Mèo học bài hơi quá sức rồi.</h1>
        <p>Nội dung chưa thể hiển thị. Bạn có thể tải lại trang hoặc quay về tổng quan để tiếp tục học.</p>
        <div>
          <button className="button" onClick={() => window.location.reload()}>Tải lại trang</button>
          <button className="button button-soft" onClick={this.reset}>Về tổng quan</button>
        </div>
      </main>
    );
  }
}
