-- ============================================================================
-- YASAMI PULSE - Database Schema
-- ============================================================================
-- Auteur: Équipe YASAMI
-- Date: 14 mai 2026
-- Version: 1.0
-- Description: Structure complète de la base de données pour YASAMI PULSE
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================================================
-- ENUMS
-- ============================================================================

-- Rôles utilisateur
CREATE TYPE user_role AS ENUM ('super_admin', 'company_admin', 'manager', 'employee');

-- Statut employé
CREATE TYPE employee_status AS ENUM ('active', 'inactive', 'on_leave', 'terminated');

-- Départements
CREATE TYPE department AS ENUM ('security', 'btp', 'administration', 'logistics', 'sales', 'other');

-- Rôles employé
CREATE TYPE employee_role AS ENUM ('admin', 'manager', 'supervisor', 'agent', 'worker');

-- Statut pointage
CREATE TYPE attendance_status AS ENUM ('present', 'late', 'absent', 'excused');

-- Statut tâche
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'in_review', 'completed', 'cancelled');

-- Priorité tâche
CREATE TYPE task_priority AS ENUM ('low', 'normal', 'high', 'urgent');

-- Statut projet
CREATE TYPE project_status AS ENUM ('planned', 'in_progress', 'on_hold', 'completed', 'cancelled');

-- Statut conflit
CREATE TYPE conflict_status AS ENUM ('new', 'in_review', 'awaiting_decision', 'resolved', 'appealed');

-- Type conflit
CREATE TYPE conflict_type AS ENUM ('disciplinary', 'performance', 'harassment', 'theft', 'other');

-- Sévérité sanction
CREATE TYPE sanction_severity AS ENUM ('warning', 'suspension', 'demotion', 'termination');

-- Type notification
CREATE TYPE notification_type AS ENUM ('info', 'success', 'warning', 'error', 'alert');

-- Statut notification
CREATE TYPE notification_status AS ENUM ('unread', 'read', 'archived');

-- Type abonnement
CREATE TYPE subscription_plan AS ENUM ('free', 'pro', 'enterprise');

-- Statut abonnement
CREATE TYPE subscription_status AS ENUM ('active', 'trial', 'past_due', 'cancelled', 'expired');

-- ============================================================================
-- TABLES PRINCIPALES
-- ============================================================================

-- Table: companies (Entreprises - Multi-tenant)
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    logo_url TEXT,
    siret VARCHAR(20),
    tax_id VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100) DEFAULT 'Senegal',
    phone VARCHAR(50),
    email VARCHAR(255),
    website TEXT,
    sector VARCHAR(100),
    employee_count INTEGER DEFAULT 0,
    subscription_plan subscription_plan DEFAULT 'free',
    subscription_status subscription_status DEFAULT 'trial',
    trial_ends_at TIMESTAMP WITH TIME ZONE,
    subscription_renews_at TIMESTAMP WITH TIME ZONE,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Table: profiles (Profils utilisateurs - Extension de auth.users)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(50),
    avatar_url TEXT,
    role user_role DEFAULT 'employee',
    department department,
    is_active BOOLEAN DEFAULT true,
    last_login_at TIMESTAMP WITH TIME ZONE,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, email)
);

-- ============================================================================
-- TABLES RESSOURCES HUMAINES
-- ============================================================================

-- Table: employees (Employés)
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    employee_number VARCHAR(50) UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    date_of_birth DATE,
    hire_date DATE NOT NULL,
    termination_date DATE,
    role employee_role NOT NULL,
    department department NOT NULL,
    manager_id UUID REFERENCES employees(id),
    status employee_status DEFAULT 'active',
    salary DECIMAL(12, 2),
    address TEXT,
    city VARCHAR(100),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(50),
    documents JSONB DEFAULT '{}',
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Table: departments (Départements personnalisés)
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20),
    description TEXT,
    manager_id UUID REFERENCES employees(id),
    budget DECIMAL(12, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, code)
);

-- ============================================================================
-- TABLES OPÉRATIONNELLES
-- ============================================================================

-- Table: attendance_records (Pointages)
CREATE TABLE attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    zone_id UUID REFERENCES zones(id) ON DELETE SET NULL,
    date DATE NOT NULL,
    check_in_time TIMESTAMP WITH TIME ZONE,
    check_out_time TIMESTAMP WITH TIME ZONE,
    status attendance_status DEFAULT 'present',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    location_accuracy DECIMAL(10, 2),
    device_info JSONB,
    qr_code VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, date)
);

-- Table: zones (Zones de pointage)
CREATE TABLE zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    address TEXT,
    city VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    radius_meters INTEGER DEFAULT 100,
    is_active BOOLEAN DEFAULT true,
    qr_code_template VARCHAR(100),
    working_hours JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: work_schedules (Horaires de travail)
CREATE TABLE work_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_default BOOLEAN DEFAULT false,
    monday JSONB DEFAULT '{"start": "08:00", "end": "17:00", "enabled": true}',
    tuesday JSONB DEFAULT '{"start": "08:00", "end": "17:00", "enabled": true}',
    wednesday JSONB DEFAULT '{"start": "08:00", "end": "17:00", "enabled": true}',
    thursday JSONB DEFAULT '{"start": "08:00", "end": "17:00", "enabled": true}',
    friday JSONB DEFAULT '{"start": "08:00", "end": "17:00", "enabled": true}',
    saturday JSONB DEFAULT '{"start": null, "end": null, "enabled": false}',
    sunday JSONB DEFAULT '{"start": null, "end": null, "enabled": false}',
    break_duration_minutes INTEGER DEFAULT 60,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: employee_schedules (Assignation horaires aux employés)
CREATE TABLE employee_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    schedule_id UUID NOT NULL REFERENCES work_schedules(id) ON DELETE CASCADE,
    effective_date DATE NOT NULL,
    end_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, effective_date)
);

-- ============================================================================
-- TABLES PROJETS & TÂCHES
-- ============================================================================

-- Table: projects (Projets)
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    client_name VARCHAR(255),
    client_email VARCHAR(255),
    client_phone VARCHAR(50),
    budget DECIMAL(12, 2),
    start_date DATE,
    end_date DATE,
    status project_status DEFAULT 'planned',
    progress_percentage INTEGER DEFAULT 0,
    manager_id UUID REFERENCES employees(id),
    department department,
    location TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Table: project_members (Membres de projet)
CREATE TABLE project_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'member',
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(project_id, employee_id)
);

-- Table: tasks (Tâches)
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    parent_task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_to UUID REFERENCES employees(id) ON DELETE SET NULL,
    created_by UUID REFERENCES employees(id),
    status task_status DEFAULT 'todo',
    priority task_priority DEFAULT 'normal',
    due_date TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    estimated_hours DECIMAL(5, 2),
    actual_hours DECIMAL(5, 2),
    tags TEXT[],
    attachments JSONB DEFAULT '[]',
    checklist JSONB DEFAULT '[]',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Table: task_comments (Commentaires de tâches)
CREATE TABLE task_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    mentions UUID[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- TABLES ANALYTICS (IVE)
-- ============================================================================

-- Table: ive_scores (Scores IVE)
CREATE TABLE ive_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
    productivity_score INTEGER CHECK (productivity_score >= 0 AND productivity_score <= 100),
    discipline_score INTEGER CHECK (discipline_score >= 0 AND discipline_score <= 100),
    reliability_score INTEGER CHECK (reliability_score >= 0 AND reliability_score <= 100),
    impact_score INTEGER CHECK (impact_score >= 0 AND impact_score <= 100),
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    trend INTEGER DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, period_start, period_end)
);

-- Table: ive_history (Historique IVE quotidien)
CREATE TABLE ive_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    score INTEGER NOT NULL,
    productivity_score INTEGER,
    discipline_score INTEGER,
    reliability_score INTEGER,
    impact_score INTEGER,
    factors JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, date)
);

-- ============================================================================
-- TABLES CONFLITS & ARBITRAGE
-- ============================================================================

-- Table: conflicts (Conflits/Plaintes)
CREATE TABLE conflicts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    complainant_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    accused_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    conflict_type conflict_type NOT NULL,
    description TEXT NOT NULL,
    incident_date DATE,
    incident_location TEXT,
    witnesses UUID[] DEFAULT '{}',
    evidence JSONB DEFAULT '[]',
    status conflict_status DEFAULT 'new',
    ai_analysis JSONB,
    ai_score INTEGER,
    ai_recommendation TEXT,
    severity_score INTEGER CHECK (severity_score >= 0 AND severity_score <= 100),
    assigned_to UUID REFERENCES employees(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: conflict_sanctions (Sanctions)
CREATE TABLE conflict_sanctions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conflict_id UUID NOT NULL REFERENCES conflicts(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    sanction_type sanction_severity NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    is_appealed BOOLEAN DEFAULT false,
    appeal_reason TEXT,
    appeal_status VARCHAR(50) DEFAULT 'none',
    appeal_decision_at TIMESTAMP WITH TIME ZONE,
    decided_by UUID REFERENCES employees(id),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: conflict_timeline (Timeline des conflits)
CREATE TABLE conflict_timeline (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conflict_id UUID NOT NULL REFERENCES conflicts(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    description TEXT,
    performed_by UUID REFERENCES employees(id),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- TABLES VENTES
-- ============================================================================

-- Table: sales (Ventes)
CREATE TABLE sales (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    salesperson_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255),
    client_phone VARCHAR(50),
    product_service VARCHAR(255) NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'XOF',
    sale_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'completed',
    commission_rate DECIMAL(5, 2),
    commission_amount DECIMAL(12, 2),
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: sales_targets (Objectifs de vente)
CREATE TABLE sales_targets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    target_amount DECIMAL(12, 2) NOT NULL,
    achieved_amount DECIMAL(12, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, period_start, period_end)
);

-- ============================================================================
-- TABLES SUPPORT
-- ============================================================================

-- Table: notifications (Notifications)
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB DEFAULT '{}',
    status notification_status DEFAULT 'unread',
    action_url TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    read_at TIMESTAMP WITH TIME ZONE
);

-- Table: audit_logs (Logs d'audit)
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100),
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: settings (Paramètres globaux)
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    key VARCHAR(100) NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, key)
);

-- Table: holidays (Jours fériés)
CREATE TABLE holidays (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    is_recurring BOOLEAN DEFAULT false,
    country VARCHAR(100) DEFAULT 'Senegal',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, date)
);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Companies
CREATE INDEX idx_companies_slug ON companies(slug);
CREATE INDEX idx_companies_subscription ON companies(subscription_plan, subscription_status);

-- Profiles
CREATE INDEX idx_profiles_company ON profiles(company_id);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);

-- Employees
CREATE INDEX idx_employees_company ON employees(company_id);
CREATE INDEX idx_employees_department ON employees(department);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_employees_manager ON employees(manager_id);
CREATE INDEX idx_employees_number ON employees(employee_number);

-- Attendance
CREATE INDEX idx_attendance_company ON attendance_records(company_id);
CREATE INDEX idx_attendance_employee ON attendance_records(employee_id);
CREATE INDEX idx_attendance_date ON attendance_records(date);
CREATE INDEX idx_attendance_status ON attendance_records(status);
CREATE INDEX idx_attendance_zone ON attendance_records(zone_id);
CREATE INDEX idx_attendance_composite ON attendance_records(employee_id, date);

-- Zones
CREATE INDEX idx_zones_company ON zones(company_id);
CREATE INDEX idx_zones_code ON zones(code);

-- Tasks
CREATE INDEX idx_tasks_company ON tasks(company_id);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- Projects
CREATE INDEX idx_projects_company ON projects(company_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_manager ON projects(manager_id);

-- IVE Scores
CREATE INDEX idx_ive_company ON ive_scores(company_id);
CREATE INDEX idx_ive_employee ON ive_scores(employee_id);
CREATE INDEX idx_ive_period ON ive_scores(period_start, period_end);
CREATE INDEX idx_ive_score ON ive_scores(score);

-- Conflicts
CREATE INDEX idx_conflicts_company ON conflicts(company_id);
CREATE INDEX idx_conflicts_status ON conflicts(status);
CREATE INDEX idx_conflicts_complainant ON conflicts(complainant_id);
CREATE INDEX idx_conflicts_accused ON conflicts(accused_id);

-- Notifications
CREATE INDEX idx_notifications_company ON notifications(company_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_notifications_employee ON notifications(employee_id);

-- Audit Logs
CREATE INDEX idx_audit_company ON audit_logs(company_id);
CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_created ON audit_logs(created_at);

-- Sales
CREATE INDEX idx_sales_company ON sales(company_id);
CREATE INDEX idx_sales_salesperson ON sales(salesperson_id);
CREATE INDEX idx_sales_date ON sales(sale_date);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ive_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE ive_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE conflicts ENABLE ROW LEVEL SECURITY;
ALTER TABLE conflict_sanctions ENABLE ROW LEVEL SECURITY;
ALTER TABLE conflict_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE holidays ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- RLS POLICIES
-- ============================================================================

-- Companies: Super admin can read all, company admins can read their own
CREATE POLICY "Super admins can view all companies"
ON companies FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'super_admin'
  )
);

CREATE POLICY "Company admins can view their company"
ON companies FOR SELECT
TO authenticated
USING (
  id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

-- Profiles: Users can view their own profile, company admins can view company profiles
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
TO authenticated
USING (id = auth.uid());

CREATE POLICY "Company members can view company profiles"
ON profiles FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
TO authenticated
USING (id = auth.uid());

-- Employees: Company members can view company employees
CREATE POLICY "Company members can view employees"
ON employees FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Company admins can insert employees"
ON employees FOR INSERT
TO authenticated
WITH CHECK (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'manager')
  )
);

CREATE POLICY "Company admins can update employees"
ON employees FOR UPDATE
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'manager')
  )
);

-- Attendance: Company members can view company attendance
CREATE POLICY "Company members can view attendance"
ON attendance_records FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Employees can insert own attendance"
ON attendance_records FOR INSERT
TO authenticated
WITH CHECK (
  employee_id IN (
    SELECT id FROM employees
    WHERE user_id = auth.uid()
  )
);

-- Tasks: Company members can view company tasks
CREATE POLICY "Company members can view tasks"
ON tasks FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Company admins can manage tasks"
ON tasks FOR ALL
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'manager')
  )
);

-- Projects: Company members can view company projects
CREATE POLICY "Company members can view projects"
ON projects FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Company admins can manage projects"
ON projects FOR ALL
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'manager')
  )
);

-- IVE Scores: Company members can view company IVE
CREATE POLICY "Company members can view IVE"
ON ive_scores FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

-- Conflicts: Company members can view company conflicts
CREATE POLICY "Company members can view conflicts"
ON conflicts FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Company admins can manage conflicts"
ON conflicts FOR ALL
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'manager')
  )
);

-- Notifications: Users can view their own notifications
CREATE POLICY "Users can view own notifications"
ON notifications FOR SELECT
TO authenticated
USING (user_id = auth.uid() OR employee_id IN (
  SELECT id FROM employees WHERE user_id = auth.uid()
));

CREATE POLICY "System can insert notifications"
ON notifications FOR INSERT
TO authenticated
WITH CHECK (true);

-- Audit Logs: Company admins can view company logs
CREATE POLICY "Company admins can view audit logs"
ON audit_logs FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'super_admin')
  )
);

CREATE POLICY "System can insert audit logs"
ON audit_logs FOR INSERT
TO authenticated
WITH CHECK (true);

-- Settings: Company members can view company settings
CREATE POLICY "Company members can view settings"
ON settings FOR SELECT
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
  )
);

CREATE POLICY "Company admins can update settings"
ON settings FOR UPDATE
TO authenticated
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role IN ('company_admin', 'manager')
  )
);

-- ============================================================================
-- TRIGGERS & FUNCTIONS
-- ============================================================================

-- Function: Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to all relevant tables
CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_attendance_updated_at BEFORE UPDATE ON attendance_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_zones_updated_at BEFORE UPDATE ON zones
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_conflicts_updated_at BEFORE UPDATE ON conflicts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sales_updated_at BEFORE UPDATE ON sales
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function: Create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, first_name, last_name, email)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'first_name', 'User'),
        COALESCE(NEW.raw_user_meta_data->>'last_name', 'Name'),
        NEW.email
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Create profile on signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function: Update employee count on company
CREATE OR REPLACE FUNCTION update_employee_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE companies
        SET employee_count = employee_count + 1
        WHERE id = NEW.company_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE companies
        SET employee_count = employee_count - 1
        WHERE id = OLD.company_id;
        RETURN OLD;
    ELSIF TG_OP = 'UPDATE' THEN
        IF OLD.company_id != NEW.company_id THEN
            UPDATE companies
            SET employee_count = employee_count - 1
            WHERE id = OLD.company_id;
            UPDATE companies
            SET employee_count = employee_count + 1
            WHERE id = NEW.company_id;
        END IF;
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Update employee count
CREATE TRIGGER update_company_employee_count
    AFTER INSERT OR UPDATE OR DELETE ON employees
    FOR EACH ROW EXECUTE FUNCTION update_employee_count();

-- Function: Log audit entry
CREATE OR REPLACE FUNCTION log_audit_entry()
RETURNS TRIGGER AS $$
DECLARE
    user_company_id UUID;
BEGIN
    -- Get company_id from user
    SELECT company_id INTO user_company_id
    FROM profiles
    WHERE id = auth.uid();

    INSERT INTO audit_logs (
        company_id,
        user_id,
        action,
        entity_type,
        entity_id,
        old_values,
        new_values
    )
    VALUES (
        user_company_id,
        auth.uid(),
        TG_OP,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        to_jsonb(OLD),
        to_jsonb(NEW)
    );

    IF TG_OP = 'DELETE' THEN
        RETURN OLD;
    ELSE
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Apply audit logging to critical tables (optional - can be enabled per table)
-- CREATE TRIGGER audit_employees
--     AFTER INSERT OR UPDATE OR DELETE ON employees
--     FOR EACH ROW EXECUTE FUNCTION log_audit_entry();

-- ============================================================================
-- VIEWS
-- ============================================================================

-- View: Employee summary with IVE
CREATE OR REPLACE VIEW employee_summary AS
SELECT
    e.id,
    e.company_id,
    e.employee_number,
    e.first_name,
    e.last_name,
    e.email,
    e.role,
    e.department,
    e.status,
    e.hire_date,
    COALESCE(ive.score, 0) as current_ive_score,
    COALESCE(ive.productivity_score, 0) as productivity_score,
    COALESCE(ive.discipline_score, 0) as discipline_score,
    COALESCE(ive.reliability_score, 0) as reliability_score,
    COALESCE(ive.impact_score, 0) as impact_score,
    COALESCE(ive.trend, 0) as ive_trend,
    COUNT(DISTINCT ar.id) FILTER (WHERE ar.date = CURRENT_DATE) as attendance_today,
    COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'completed') as completed_tasks,
    COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'in_progress') as in_progress_tasks
FROM employees e
LEFT JOIN ive_scores ive ON ive.employee_id = e.id
    AND ive.period_end = (
        SELECT MAX(period_end)
        FROM ive_scores
        WHERE employee_id = e.id
    )
LEFT JOIN attendance_records ar ON ar.employee_id = e.id
LEFT JOIN tasks t ON t.assigned_to = e.id
GROUP BY e.id, ive.score, ive.productivity_score, ive.discipline_score, 
    ive.reliability_score, ive.impact_score, ive.trend;

-- View: Daily attendance summary
CREATE OR REPLACE VIEW daily_attendance_summary AS
SELECT
    company_id,
    date,
    COUNT(*) FILTER (WHERE status = 'present') as present_count,
    COUNT(*) FILTER (WHERE status = 'late') as late_count,
    COUNT(*) FILTER (WHERE status = 'absent') as absent_count,
    COUNT(*) FILTER (WHERE status = 'excused') as excused_count,
    COUNT(*) as total_count,
    ROUND(
        (COUNT(*) FILTER (WHERE status IN ('present', 'late'))::NUMERIC / COUNT(*)) * 100,
        2
    ) as attendance_rate
FROM attendance_records
GROUP BY company_id, date;

-- View: Company dashboard stats
CREATE OR REPLACE VIEW company_dashboard_stats AS
SELECT
    c.id as company_id,
    c.name as company_name,
    COUNT(DISTINCT e.id) as total_employees,
    COUNT(DISTINCT e.id) FILTER (WHERE e.status = 'active') as active_employees,
    ROUND(AVG(ive.score), 2) as average_ive_score,
    COUNT(DISTINCT p.id) as total_projects,
    COUNT(DISTINCT p.id) FILTER (WHERE p.status = 'in_progress') as active_projects,
    COUNT(DISTINCT t.id) as total_tasks,
    COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'completed') as completed_tasks,
    COUNT(DISTINCT conf.id) as open_conflicts,
    SUM(s.amount) FILTER (WHERE s.sale_date = CURRENT_DATE) as today_sales
FROM companies c
LEFT JOIN employees e ON e.company_id = c.id
LEFT JOIN ive_scores ive ON ive.employee_id = e.id
    AND ive.period_end = (
        SELECT MAX(period_end)
        FROM ive_scores
    )
LEFT JOIN projects p ON p.company_id = c.id
LEFT JOIN tasks t ON t.company_id = c.id
LEFT JOIN conflicts conf ON conf.company_id = c.id AND conf.status IN ('new', 'in_review', 'awaiting_decision')
LEFT JOIN sales s ON s.company_id = c.id
GROUP BY c.id, c.name;

-- ============================================================================
-- INITIAL DATA
-- ============================================================================

-- Insert default work schedule (can be customized per company)
INSERT INTO work_schedules (company_id, name, description, is_default) VALUES
(
    (SELECT id FROM companies LIMIT 1),
    'Standard Schedule',
    'Horaires de travail standard (8h-17h)',
    true
) ON CONFLICT DO NOTHING;

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================
