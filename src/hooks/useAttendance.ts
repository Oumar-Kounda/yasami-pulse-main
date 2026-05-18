/**
 * Hook useAttendance
 * 
 * Hook React pour gérer les pointages et la présence
 * 
 * @module hooks/useAttendance
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  getTodayAttendance,
  getAttendanceStats,
  getAttendanceWithFilters,
  checkIn,
  checkOut,
  getZones,
  getZoneStats,
  generateQRCode,
  exportAttendanceCSV,
} from '@/lib/api/attendance';
import type { AttendanceRecord, Zone, AttendanceFilter } from '@/types/database';

/**
 * Hook pour récupérer les pointages du jour
 */
export function useTodayAttendance(companyId: string, date?: string) {
  return useQuery({
    queryKey: ['attendance', 'today', companyId, date],
    queryFn: () => getTodayAttendance(companyId, date),
    enabled: !!companyId,
  });
}

/**
 * Hook pour récupérer les statistiques de présence
 */
export function useAttendanceStats(companyId: string, date?: string) {
  return useQuery({
    queryKey: ['attendance', 'stats', companyId, date],
    queryFn: () => getAttendanceStats(companyId, date),
    enabled: !!companyId,
  });
}

/**
 * Hook pour récupérer les pointages filtrés
 */
export function useAttendanceFilters(companyId: string, filters: AttendanceFilter) {
  return useQuery({
    queryKey: ['attendance', 'filtered', companyId, filters],
    queryFn: () => getAttendanceWithFilters(companyId, filters),
    enabled: !!companyId,
  });
}

/**
 * Hook pour récupérer les zones de pointage
 */
export function useZones(companyId: string) {
  return useQuery({
    queryKey: ['zones', companyId],
    queryFn: () => getZones(companyId),
    enabled: !!companyId,
  });
}

/**
 * Hook pour récupérer les statistiques par zone
 */
export function useZoneStats(companyId: string, date?: string) {
  return useQuery({
    queryKey: ['zones', 'stats', companyId, date],
    queryFn: () => getZoneStats(companyId, date),
    enabled: !!companyId,
  });
}

/**
 * Hook pour le check-in
 */
export function useCheckIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      employeeId,
      zoneId,
      latitude,
      longitude,
      qrCode,
    }: {
      employeeId: string;
      zoneId: string;
      latitude?: number;
      longitude?: number;
      qrCode?: string;
    }) => checkIn(employeeId, zoneId, latitude, longitude, qrCode),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
}

/**
 * Hook pour le check-out
 */
export function useCheckOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (attendanceId: string) => checkOut(attendanceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
}

/**
 * Hook pour générer un QR code
 */
export function useGenerateQRCode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (zoneId: string) => generateQRCode(zoneId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['zones'] });
    },
  });
}

/**
 * Hook pour exporter les données en CSV
 */
export function useExportAttendance() {
  return useMutation({
    mutationFn: ({ companyId, filters }: { companyId: string; filters: AttendanceFilter }) =>
      exportAttendanceCSV(companyId, filters),
  });
}

/**
 * Hook combiné pour la page Track
 */
export function useTrackPage(companyId: string, date?: string) {
  const attendanceQuery = useTodayAttendance(companyId, date);
  const statsQuery = useAttendanceStats(companyId, date);
  const zonesQuery = useZones(companyId);
  const zoneStatsQuery = useZoneStats(companyId, date);
  const generateQR = useGenerateQRCode();
  const exportData = useExportAttendance();

  const isLoading = 
    attendanceQuery.isLoading || 
    statsQuery.isLoading || 
    zonesQuery.isLoading || 
    zoneStatsQuery.isLoading;

  const error = 
    attendanceQuery.error || 
    statsQuery.error || 
    zonesQuery.error || 
    zoneStatsQuery.error;

  return {
    attendance: attendanceQuery.data || [],
    stats: statsQuery.data,
    zones: zonesQuery.data || [],
    zoneStats: zoneStatsQuery.data || [],
    isLoading,
    error,
    generateQR,
    exportData,
    refetch: () => {
      attendanceQuery.refetch();
      statsQuery.refetch();
      zonesQuery.refetch();
      zoneStatsQuery.refetch();
    },
  };
}
