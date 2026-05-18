/**
 * API Attendance - Gestion des pointages
 * 
 * Ce fichier contient toutes les fonctions pour interagir avec l'API backend
 * 
 * @module lib/api/attendance
 */

import { attendanceApi } from './client';
import type { AttendanceFilter } from '@/types/database';

/**
 * Récupère les pointages du jour pour une entreprise
 */
export async function getTodayAttendance(
  companyId: string,
  date?: string
) {
  const { records } = await attendanceApi.getToday(companyId, date);
  return records;
}

/**
 * Récupère les statistiques de présence pour une date donnée
 */
export async function getAttendanceStats(
  companyId: string,
  date?: string
) {
  const { stats } = await attendanceApi.getStats(companyId, date);
  return stats;
}

/**
 * Effectue un check-in
 */
export async function checkIn(
  employeeId: string,
  zoneId: string,
  latitude?: number,
  longitude?: number,
  qrCode?: string
) {
  const { id } = await attendanceApi.checkIn({
    employee_id: employeeId,
    zone_id: zoneId,
    latitude,
    longitude,
    qr_code: qrCode,
  });
  return id;
}

/**
 * Effectue un check-out
 */
export async function checkOut(attendanceId: string) {
  await attendanceApi.checkOut(attendanceId);
}

/**
 * Récupère les zones de pointage d'une entreprise
 */
export async function getZones(companyId: string) {
  const { zones } = await attendanceApi.getZones(companyId);
  return zones;
}

/**
 * Exporte les pointages en CSV
 */
export async function exportAttendanceCSV(
  companyId: string,
  filters: AttendanceFilter
): Promise<string> {
  const records = await getTodayAttendance(companyId, filters.date_from);

  const headers = ['Employé', 'Date', 'Heure Arrivée', 'Heure Départ', 'Statut', 'Zone'];
  const rows = records.map((record: any) => [
    `${record.first_name} ${record.last_name}`,
    record.date,
    record.check_in_time || '',
    record.check_out_time || '',
    record.status,
    record.zone_name || '',
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.join(','))
    .join('\n');

  return csv;
}
