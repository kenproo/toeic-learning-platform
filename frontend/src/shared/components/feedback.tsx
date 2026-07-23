import type {ReactNode} from 'react';
import {normalizeApiError} from '../api/normalizeApiError';
import {LoadingMascot} from './LoadingMascot';

export const LoadingSpinner = ({label}: {label?: string}) => <LoadingMascot label={label}/>;
export const PageSkeleton = () => <LoadingMascot label="Đang tải nội dung..."/>;
export const EmptyState = ({title = 'Chưa có dữ liệu'}: {title?: string}) => <div className="state"><h2>{title}</h2><p>Hãy quay lại sau hoặc thay đổi điều kiện tìm kiếm.</p></div>;

export function ErrorState({message, error, onRetry}: {message?: string; error?: unknown; onRetry?: () => void}) {
  const normalized = error ? normalizeApiError(error) : undefined;
  return (
    <div className="state error">
      <span className="error-mark">!</span>
      <h2>Không thể tải dữ liệu</h2>
      <p>{message ?? normalized?.message ?? 'Đã có lỗi xảy ra. Vui lòng thử lại.'}</p>
      {normalized?.requestId && <small>Mã hỗ trợ: {normalized.requestId}</small>}
      {onRetry && <button className="button" onClick={onRetry}>Thử lại</button>}
    </div>
  );
}

export const PageContainer = ({children}: {children: ReactNode}) => <main className="container">{children}</main>;

export function PermissionGuard({permission, children}: {permission: string; children: ReactNode}) {
  try {
    const parsed = JSON.parse(sessionStorage.getItem('toeic_permissions') ?? '[]');
    const permissions = Array.isArray(parsed) ? parsed : [];
    return permissions.includes(permission) ? <>{children}</> : null;
  } catch {
    sessionStorage.removeItem('toeic_permissions');
    return null;
  }
}
