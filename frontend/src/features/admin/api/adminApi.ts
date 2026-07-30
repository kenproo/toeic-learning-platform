import client from '../../../shared/api/axiosClient';
import {unwrapApiData} from '../../../shared/api/unwrapApiResponse';
import {API_ENDPOINTS} from '../../../shared/constants/apiEndpoints';
import type {ApiResponse} from '../../../shared/types/api';

export type ExamStatus = 'DRAFT' | 'PUBLISHED' | 'HIDDEN' | 'ARCHIVED';
export interface AdminExam { id: string; title: string; slug: string; examType: string; durationMinutes: number; totalQuestions: number; status: ExamStatus; }
export interface AdminDashboard { totalExams: number; publishedExams: number; draftExams: number; recentExams: AdminExam[]; }
export interface ExamImportResult { importedCount: number; importedExams: AdminExam[]; }
export interface EtsPackageImportResult { testId: string; releaseId: string; examId: string; questionCount: number; passageSetCount: number; solutionCount: number; }

export const adminApi = {
  dashboard: () => client.get<ApiResponse<AdminDashboard>>(API_ENDPOINTS.admin.dashboard).then((response) => unwrapApiData(response.data)),
  importExams: (file: File) => {
    const body = new FormData();
    body.append('file', file);
    return client.post<ApiResponse<ExamImportResult>>(API_ENDPOINTS.admin.importExams, body, {headers: {'Content-Type': 'multipart/form-data'}}).then((response) => unwrapApiData(response.data));
  },
  importEtsPackage: (publicPackage: File, adminPackage: File) => {
    const body = new FormData();
    body.append('publicPackage', publicPackage);
    body.append('adminPackage', adminPackage);
    return client.post<ApiResponse<EtsPackageImportResult>>(API_ENDPOINTS.admin.importEtsPackage, body, {headers: {'Content-Type': 'multipart/form-data'}}).then((response) => unwrapApiData(response.data));
  },
};
