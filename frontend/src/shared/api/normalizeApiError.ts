import axios from 'axios';
import type {ApiResponse, AppApiError} from '../types/api';

const statusMessages: Record<number, string> = {
  400: 'Dữ liệu gửi lên chưa hợp lệ.',
  401: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
  403: 'Bạn không có quyền thực hiện thao tác này.',
  404: 'Không tìm thấy nội dung được yêu cầu.',
  409: 'Dữ liệu đã tồn tại hoặc đang bị xung đột.',
  422: 'Một số thông tin chưa đúng. Vui lòng kiểm tra lại.',
  429: 'Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.',
  500: 'Máy chủ đang gặp sự cố.',
  502: 'Dịch vụ tạm thời chưa sẵn sàng.',
  503: 'Hệ thống đang bảo trì. Vui lòng thử lại sau.',
};

function fieldErrors(value: unknown): Record<string, string> | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  return Object.fromEntries(Object.entries(value).map(([key, message]) => [key, Array.isArray(message) ? String(message[0]) : String(message)]));
}

export function normalizeApiError(error: unknown): AppApiError {
  if (axios.isCancel(error)) return {code: 'REQUEST_CANCELLED', message: 'Yêu cầu đã được hủy.', isNetworkError: false, isTimeout: false};
  if (axios.isAxiosError<ApiResponse<unknown>>(error)) {
    const body = error.response?.data;
    const status = error.response?.status;
    const isTimeout = error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT';
    const isNetworkError = !error.response;
    const message = isTimeout
      ? 'Kết nối mất quá nhiều thời gian. Vui lòng thử lại.'
      : isNetworkError
        ? typeof navigator === 'undefined' || navigator.onLine ? 'Không thể kết nối đến máy chủ.' : 'Thiết bị đang mất kết nối Internet.'
        : body?.message || (status ? statusMessages[status] : undefined) || 'Yêu cầu chưa thể hoàn tất.';
    return {
      status,
      code: body?.code ?? (isTimeout ? 'TIMEOUT' : isNetworkError ? 'NETWORK_ERROR' : 'REQUEST_FAILED'),
      message,
      fieldErrors: fieldErrors(body?.errors),
      requestId: body?.requestId ?? error.response?.headers?.['x-request-id'],
      isNetworkError,
      isTimeout,
    };
  }
  if (error instanceof Error) return {code: error.name || 'APP_ERROR', message: error.message || 'Ứng dụng gặp lỗi ngoài dự kiến.', isNetworkError: false, isTimeout: false};
  if (typeof error === 'string' && error.trim()) return {code: 'APP_ERROR', message: error, isNetworkError: false, isTimeout: false};
  return {code: 'UNKNOWN_ERROR', message: 'Đã xảy ra lỗi ngoài dự kiến.', isNetworkError: false, isTimeout: false};
}
