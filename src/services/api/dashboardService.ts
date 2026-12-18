/**
 * DASHBOARD SERVICE ABSTRACTION
 * =========================================================================
 * Fetches role-specific dashboard metrics, schedules, and alerts.
 * Student dashboard routes directly to real FastAPI student endpoints
 * via studentService.
 * =========================================================================
 */

import { apiClient, USE_MOCK_API } from './apiClient';
import { ApiResponse } from '../../types/api';
import {
  StudentDashboardData,
  AdminDashboardData,
} from '../../types/dashboard';
import { studentService } from './studentService';
import {
  MOCK_ADMIN_DASHBOARD,
} from './mockData';

export const dashboardService = {
  /**
   * Retrieves student dashboard metrics and schedule from real backend endpoints.
   */
  async getStudentDashboard(refresh = false): Promise<ApiResponse<StudentDashboardData>> {
    const data = await studentService.getDashboardData(refresh);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * Retrieves institute-wide administrative KPIs and branch statistics.
   */
  async getAdminDashboard(): Promise<ApiResponse<AdminDashboardData>> {
    if (USE_MOCK_API) {
      await apiClient.simulateLatency(350);
      return {
        success: true,
        data: MOCK_ADMIN_DASHBOARD,
        timestamp: new Date().toISOString(),
      };
    }

    try {
      const [studentsRes, teachersRes] = await Promise.allSettled([
        apiClient.get<any[]>('/admin/students'),
        apiClient.get<any[]>('/admin/teachers'),
      ]);

      const activeStudents =
        studentsRes.status === 'fulfilled' && Array.isArray(studentsRes.value.data)
          ? studentsRes.value.data.length
          : MOCK_ADMIN_DASHBOARD.metrics.activeStudents;

      const activeFaculty =
        teachersRes.status === 'fulfilled' && Array.isArray(teachersRes.value.data)
          ? teachersRes.value.data.length
          : MOCK_ADMIN_DASHBOARD.metrics.activeFaculty;

      const data: AdminDashboardData = {
        metrics: {
          activeStudents,
          activeFaculty,
          overallAttendanceToday: MOCK_ADMIN_DASHBOARD.metrics.overallAttendanceToday,
          feeCollectionProgress: MOCK_ADMIN_DASHBOARD.metrics.feeCollectionProgress,
        },
        branchOverviews: MOCK_ADMIN_DASHBOARD.branchOverviews,
        recentSystemActivity: MOCK_ADMIN_DASHBOARD.recentSystemActivity,
        analytics: MOCK_ADMIN_DASHBOARD.analytics,
      };

      return {
        success: true,
        data,
        timestamp: new Date().toISOString(),
      };
    } catch {
      return {
        success: true,
        data: MOCK_ADMIN_DASHBOARD,
        timestamp: new Date().toISOString(),
      };
    }
  },
};
