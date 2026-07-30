import type {ApiResponse} from '../types/api';

export function unwrapApiData<T>(response: ApiResponse<T>): T {
  if (!response.success || response.data === undefined) {
    throw new Error(response.message || 'Phản hồi API không chứa dữ liệu.');
  }
  return response.data;
}
