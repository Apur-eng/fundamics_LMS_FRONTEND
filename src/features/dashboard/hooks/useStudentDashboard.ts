import { useState, useEffect, useCallback, useRef } from 'react';
import { dashboardService } from '../../../services/api/dashboardService';
import { StudentDashboardData } from '../../../types/dashboard';
import { useToast } from '../../../components/feedback';

export interface UseStudentDashboardResult {
  data: StudentDashboardData | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  onRefresh: () => void;
}

export const useStudentDashboard = (): UseStudentDashboardResult => {
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const inFlight = useRef(false);
  const { showToast } = useToast();

  const fetchDashboard = useCallback(
    async (isManualRefresh: boolean = false) => {
      if (inFlight.current) return;
      inFlight.current = true;
      if (isManualRefresh) {
        setRefreshing(true);
      }

      try {
        const res = await dashboardService.getStudentDashboard(isManualRefresh);
        if (res.success && res.data) {
          setData(res.data);
          setError(null);
        } else {
          const errMsg = 'Unable to load your academic records.';
          setError(errMsg);
          if (isManualRefresh) {
            showToast({ message: errMsg, type: 'danger' });
          }
        }
      } catch {
        const errMsg = 'Unable to refresh academic records. Please try again.';
        setError(errMsg);
        if (isManualRefresh) {
          showToast({ message: errMsg, type: 'danger' });
        }
      } finally {
        inFlight.current = false;
        setLoading(false);
        setRefreshing(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const onRefresh = useCallback(() => {
    fetchDashboard(true);
  }, [fetchDashboard]);

  return {
    data,
    loading,
    refreshing,
    error,
    refetch: () => fetchDashboard(true),
    onRefresh,
  };
};
