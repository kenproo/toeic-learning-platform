export const API_ENDPOINTS = {
  auth: {
    register: '/api/v1/auth/register',
    login: '/api/v1/auth/login',
    google: '/api/v1/auth/google',
    verifyEmail: '/api/v1/auth/verify-email',
    resendVerification: '/api/v1/auth/resend-verification',
    forgotPassword: '/api/v1/auth/forgot-password',
    resetPassword: '/api/v1/auth/reset-password',
    refresh: '/api/v1/auth/refresh-token',
    logout: '/api/v1/auth/logout',
    me: '/api/v1/auth/me',
  },
  exams: {list: '/api/v1/exams', detail: (id: string) => `/api/v1/exams/${id}`, attempts: (id: string) => `/api/v1/exams/${id}/attempts`},
  attempts: {detail: (id: string) => `/api/v1/attempts/${id}`, answers: (id: string) => `/api/v1/attempts/${id}/answers`, submit: (id: string) => `/api/v1/attempts/${id}/submit`},
  results: {detail: (id: string) => `/api/v1/results/${id}`, review: (id: string) => `/api/v1/results/${id}/review`},
  progress: {overview: '/api/v1/progress/overview', history: '/api/v1/progress/history'},
  admin: {exams: '/api/v1/admin/exams', questions: '/api/v1/admin/questions', questionGroups: '/api/v1/admin/question-groups'},
} as const;
