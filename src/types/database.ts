/**
 * Types TypeScript pour la base de données Supabase
 * 
 * Ce fichier définit tous les types correspondant au schéma de la base de données.
 * Ces types sont utilisés pour assurer la sécurité des types dans toute l'application.
 * 
 * @module types/database
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  COMPANY_ADMIN = 'company_admin',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
}

export enum EmployeeStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  ON_LEAVE = 'on_leave',
  TERMINATED = 'terminated',
}

export enum Department {
  SECURITY = 'security',
  BTP = 'btp',
  ADMINISTRATION = 'administration',
  LOGISTICS = 'logistics',
  SALES = 'sales',
  OTHER = 'other',
}

export enum EmployeeRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  SUPERVISOR = 'supervisor',
  AGENT = 'agent',
  WORKER = 'worker',
}

export enum AttendanceStatus {
  PRESENT = 'present',
  LATE = 'late',
  ABSENT = 'absent',
  EXCUSED = 'excused',
}

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  IN_REVIEW = 'in_review',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum TaskPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum ProjectStatus {
  PLANNED = 'planned',
  IN_PROGRESS = 'in_progress',
  ON_HOLD = 'on_hold',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum ConflictStatus {
  NEW = 'new',
  IN_REVIEW = 'in_review',
  AWAITING_DECISION = 'awaiting_decision',
  RESOLVED = 'resolved',
  APPEALED = 'appealed',
}

export enum ConflictType {
  DISCIPLINARY = 'disciplinary',
  PERFORMANCE = 'performance',
  HARASSMENT = 'harassment',
  THEFT = 'theft',
  OTHER = 'other',
}

export enum SanctionSeverity {
  WARNING = 'warning',
  SUSPENSION = 'suspension',
  DEMOTION = 'demotion',
  TERMINATION = 'termination',
}

export enum NotificationType {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
  ALERT = 'alert',
}

export enum NotificationStatus {
  UNREAD = 'unread',
  READ = 'read',
  ARCHIVED = 'archived',
}

export enum SubscriptionPlan {
  FREE = 'free',
  PRO = 'pro',
  ENTERPRISE = 'enterprise',
}

export enum SubscriptionStatus {
  ACTIVE = 'active',
  TRIAL = 'trial',
  PAST_DUE = 'past_due',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

// ============================================================================
// TABLES
// ============================================================================

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  siret: string | null;
  tax_id: string | null;
  address: string | null;
  city: string | null;
  country: string;
  phone: string | null;
  email: string | null;
  website: string | null;
  sector: string | null;
  employee_count: number;
  subscription_plan: SubscriptionPlan;
  subscription_status: SubscriptionStatus;
  trial_ends_at: string | null;
  subscription_renews_at: string | null;
  settings: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Profile {
  id: string;
  company_id: string | null;
  first_name: string;
  last_name: string;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  department: Department | null;
  is_active: boolean;
  last_login_at: string | null;
  preferences: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface Employee {
  id: string;
  company_id: string;
  user_id: string | null;
  employee_number: string | null;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  date_of_birth: string | null;
  hire_date: string;
  termination_date: string | null;
  role: EmployeeRole;
  department: Department;
  manager_id: string | null;
  status: EmployeeStatus;
  salary: number | null;
  address: string | null;
  city: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  documents: Record<string, unknown>;
  notes: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface DepartmentRecord {
  id: string;
  company_id: string;
  name: string;
  code: string | null;
  description: string | null;
  manager_id: string | null;
  budget: number | null;
  created_at: string;
  updated_at: string;
}

export interface AttendanceRecord {
  id: string;
  company_id: string;
  employee_id: string;
  zone_id: string | null;
  date: string;
  check_in_time: string | null;
  check_out_time: string | null;
  status: AttendanceStatus;
  latitude: number | null;
  longitude: number | null;
  location_accuracy: number | null;
  device_info: Record<string, unknown> | null;
  qr_code: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Zone {
  id: string;
  company_id: string;
  name: string;
  code: string;
  address: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  radius_meters: number;
  is_active: boolean;
  qr_code_template: string | null;
  working_hours: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface WorkSchedule {
  id: string;
  company_id: string;
  name: string;
  description: string | null;
  is_default: boolean;
  monday: Record<string, unknown>;
  tuesday: Record<string, unknown>;
  wednesday: Record<string, unknown>;
  thursday: Record<string, unknown>;
  friday: Record<string, unknown>;
  saturday: Record<string, unknown>;
  sunday: Record<string, unknown>;
  break_duration_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface EmployeeSchedule {
  id: string;
  employee_id: string;
  schedule_id: string;
  effective_date: string;
  end_date: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  company_id: string;
  name: string;
  description: string | null;
  client_name: string | null;
  client_email: string | null;
  client_phone: string | null;
  budget: number | null;
  start_date: string | null;
  end_date: string | null;
  status: ProjectStatus;
  progress_percentage: number;
  manager_id: string | null;
  department: Department | null;
  location: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ProjectMember {
  id: string;
  project_id: string;
  employee_id: string;
  role: string;
  joined_at: string;
}

export interface Task {
  id: string;
  company_id: string;
  project_id: string | null;
  parent_task_id: string | null;
  title: string;
  description: string | null;
  assigned_to: string | null;
  created_by: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  completed_at: string | null;
  estimated_hours: number | null;
  actual_hours: number | null;
  tags: string[];
  attachments: unknown[];
  checklist: unknown[];
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface TaskComment {
  id: string;
  task_id: string;
  employee_id: string;
  content: string;
  mentions: string[];
  created_at: string;
  updated_at: string;
}

export interface IVEScore {
  id: string;
  company_id: string;
  employee_id: string;
  score: number;
  productivity_score: number;
  discipline_score: number;
  reliability_score: number;
  impact_score: number;
  period_start: string;
  period_end: string;
  trend: number;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface IVEHistory {
  id: string;
  employee_id: string;
  date: string;
  score: number;
  productivity_score: number | null;
  discipline_score: number | null;
  reliability_score: number | null;
  impact_score: number | null;
  factors: Record<string, unknown>;
  created_at: string;
}

export interface Conflict {
  id: string;
  company_id: string;
  complainant_id: string;
  accused_id: string;
  conflict_type: ConflictType;
  description: string;
  incident_date: string | null;
  incident_location: string | null;
  witnesses: string[];
  evidence: unknown[];
  status: ConflictStatus;
  ai_analysis: Record<string, unknown> | null;
  ai_score: number | null;
  ai_recommendation: string | null;
  severity_score: number | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConflictSanction {
  id: string;
  conflict_id: string;
  employee_id: string;
  sanction_type: SanctionSeverity;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  is_appealed: boolean;
  appeal_reason: string | null;
  appeal_status: string;
  appeal_decision_at: string | null;
  decided_by: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConflictTimeline {
  id: string;
  conflict_id: string;
  action: string;
  description: string | null;
  performed_by: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Sale {
  id: string;
  company_id: string;
  salesperson_id: string;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  product_service: string;
  amount: number;
  currency: string;
  sale_date: string;
  status: string;
  commission_rate: number | null;
  commission_amount: number | null;
  notes: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface SalesTarget {
  id: string;
  company_id: string;
  employee_id: string;
  period_start: string;
  period_end: string;
  target_amount: number;
  achieved_amount: number;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  company_id: string;
  user_id: string | null;
  employee_id: string | null;
  type: NotificationType;
  title: string;
  message: string;
  data: Record<string, unknown>;
  status: NotificationStatus;
  action_url: string | null;
  expires_at: string | null;
  created_at: string;
  read_at: string | null;
}

export interface AuditLog {
  id: string;
  company_id: string | null;
  user_id: string | null;
  employee_id: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface Setting {
  id: string;
  company_id: string;
  key: string;
  value: Record<string, unknown>;
  description: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Holiday {
  id: string;
  company_id: string;
  name: string;
  date: string;
  is_recurring: boolean;
  country: string;
  created_at: string;
}

// ============================================================================
// VIEWS
// ============================================================================

export interface EmployeeSummary {
  id: string;
  company_id: string;
  employee_number: string | null;
  first_name: string;
  last_name: string;
  email: string | null;
  role: EmployeeRole;
  department: Department;
  status: EmployeeStatus;
  hire_date: string;
  current_ive_score: number;
  productivity_score: number;
  discipline_score: number;
  reliability_score: number;
  impact_score: number;
  ive_trend: number;
  attendance_today: number;
  completed_tasks: number;
  in_progress_tasks: number;
}

export interface DailyAttendanceSummary {
  company_id: string;
  date: string;
  present_count: number;
  late_count: number;
  absent_count: number;
  excused_count: number;
  total_count: number;
  attendance_rate: number;
}

export interface CompanyDashboardStats {
  company_id: string;
  company_name: string;
  total_employees: number;
  active_employees: number;
  average_ive_score: number;
  total_projects: number;
  active_projects: number;
  total_tasks: number;
  completed_tasks: number;
  open_conflicts: number;
  today_sales: number | null;
}

// ============================================================================
// INPUT TYPES (Create/Update)
// ============================================================================

export interface CreateCompany {
  name: string;
  slug: string;
  email: string;
  country?: string;
  sector?: string;
}

export interface UpdateCompany extends Partial<CreateCompany> {
  logo_url?: string;
  siret?: string;
  address?: string;
  city?: string;
  phone?: string;
  website?: string;
  employee_count?: number;
  settings?: Record<string, unknown>;
}

export interface CreateEmployee {
  company_id: string;
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  hire_date: string;
  role: EmployeeRole;
  department: Department;
  manager_id?: string;
  salary?: number;
}

export interface UpdateEmployee extends Partial<CreateEmployee> {
  status?: EmployeeStatus;
  termination_date?: string;
  notes?: string;
}

export interface CreateTask {
  company_id: string;
  title: string;
  description?: string;
  assigned_to?: string;
  project_id?: string;
  priority?: TaskPriority;
  due_date?: string;
  estimated_hours?: number;
  tags?: string[];
}

export interface UpdateTask extends Partial<CreateTask> {
  status?: TaskStatus;
  completed_at?: string;
  actual_hours?: number;
}

export interface CreateProject {
  company_id: string;
  name: string;
  description?: string;
  client_name?: string;
  budget?: number;
  start_date?: string;
  end_date?: string;
  manager_id?: string;
  department?: Department;
}

export interface CreateConflict {
  company_id: string;
  complainant_id: string;
  accused_id: string;
  conflict_type: ConflictType;
  description: string;
  incident_date?: string;
  incident_location?: string;
  witnesses?: string[];
}

export interface CreateAttendanceRecord {
  company_id: string;
  employee_id: string;
  zone_id?: string;
  date: string;
  check_in_time?: string;
  status: AttendanceStatus;
  latitude?: number;
  longitude?: number;
  qr_code?: string;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  error: null;
}

export interface ApiError {
  data: null;
  error: {
    message: string;
    code?: string;
    details?: string;
  };
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

// ============================================================================
// PAGINATION TYPES
// ============================================================================

export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ============================================================================
// FILTER TYPES
// ============================================================================

export interface EmployeeFilter {
  department?: Department;
  status?: EmployeeStatus;
  role?: EmployeeRole;
  search?: string;
}

export interface TaskFilter {
  status?: TaskStatus;
  priority?: TaskPriority;
  assigned_to?: string;
  project_id?: string;
  search?: string;
}

export interface ConflictFilter {
  status?: ConflictStatus;
  type?: ConflictType;
  complainant_id?: string;
  accused_id?: string;
}

export interface AttendanceFilter {
  date_from?: string;
  date_to?: string;
  status?: AttendanceStatus;
  zone_id?: string;
  employee_id?: string;
}
