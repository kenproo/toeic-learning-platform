export interface ApiResponse<T> { success: boolean; status: number; code: string; message: string; data?: T; errors?: Record<string, string> | unknown; path?: string; timestamp: string; requestId?: string; }
export interface PageResponse<T> { content: T[]; page: number; size: number; totalElements: number; totalPages: number; first: boolean; last: boolean; hasNext: boolean; hasPrevious: boolean; }
export interface AppApiError { status?: number; code: string; message: string; fieldErrors?: Record<string,string>; requestId?: string; isNetworkError: boolean; isTimeout: boolean; }
