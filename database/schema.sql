-- ============================================================================
-- YASAMI PULSE - Database Schema (MySQL)
-- ============================================================================
-- Compatible avec XAMPP / MySQL 8.0+
-- ============================================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- ============================================================================
-- BASE DE DONNÉES
-- ============================================================================

CREATE DATABASE IF NOT EXISTS yasami_pulse DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE yasami_pulse;

-- ============================================================================
-- TABLES PRINCIPALES
-- ============================================================================

-- Table: companies (Entreprises)
CREATE TABLE IF NOT EXISTS companies (
    id CHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL,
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
    employee_count INT DEFAULT 0,
    subscription_plan ENUM('free', 'pro', 'enterprise') DEFAULT 'free',
    subscription_status ENUM('active', 'trial', 'past_due', 'cancelled', 'expired') DEFAULT 'trial',
    trial_ends_at DATETIME,
    subscription_renews_at DATETIME,
    settings JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME,
    PRIMARY KEY (id),
    UNIQUE KEY slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: users (Utilisateurs - Auth)
CREATE TABLE IF NOT EXISTS users (
    id CHAR(36) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(50),
    avatar_url TEXT,
    role ENUM('super_admin', 'company_admin', 'manager', 'employee') DEFAULT 'employee',
    company_id CHAR(36),
    is_active TINYINT(1) DEFAULT 1,
    last_login_at DATETIME,
    preferences JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY email (email),
    KEY company_id (company_id),
    KEY role (role),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: employees (Employés)
CREATE TABLE IF NOT EXISTS employees (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    user_id CHAR(36),
    employee_number VARCHAR(50),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    date_of_birth DATE,
    hire_date DATE NOT NULL,
    termination_date DATE,
    role ENUM('admin', 'manager', 'supervisor', 'agent', 'worker') NOT NULL,
    department ENUM('security', 'btp', 'administration', 'logistics', 'sales', 'other') NOT NULL,
    manager_id CHAR(36),
    status ENUM('active', 'inactive', 'on_leave', 'terminated') DEFAULT 'active',
    salary DECIMAL(12,2),
    address TEXT,
    city VARCHAR(100),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(50),
    documents JSON,
    notes TEXT,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY department (department),
    KEY status (status),
    KEY manager_id (manager_id),
    KEY employee_number (employee_number),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (manager_id) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: departments (Départements personnalisés)
CREATE TABLE IF NOT EXISTS departments (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20),
    description TEXT,
    manager_id CHAR(36),
    budget DECIMAL(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    UNIQUE KEY company_code (company_id, code),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (manager_id) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLES OPÉRATIONNELLES
-- ============================================================================

-- Table: attendance_records (Pointages)
CREATE TABLE IF NOT EXISTS attendance_records (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    zone_id CHAR(36),
    date DATE NOT NULL,
    check_in_time DATETIME,
    check_out_time DATETIME,
    status ENUM('present', 'late', 'absent', 'excused') DEFAULT 'present',
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    location_accuracy DECIMAL(10,2),
    device_info JSON,
    qr_code VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY employee_id (employee_id),
    KEY date (date),
    KEY status (status),
    KEY zone_id (zone_id),
    KEY employee_date (employee_id, date),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (zone_id) REFERENCES zones(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: zones (Zones de pointage)
CREATE TABLE IF NOT EXISTS zones (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(100) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    radius_meters INT DEFAULT 100,
    is_active TINYINT(1) DEFAULT 1,
    qr_code_template VARCHAR(100),
    working_hours JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    UNIQUE KEY code (code),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: work_schedules (Horaires de travail)
CREATE TABLE IF NOT EXISTS work_schedules (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_default TINYINT(1) DEFAULT 0,
    monday JSON,
    tuesday JSON,
    wednesday JSON,
    thursday JSON,
    friday JSON,
    saturday JSON,
    sunday JSON,
    break_duration_minutes INT DEFAULT 60,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: employee_schedules (Assignation horaires aux employés)
CREATE TABLE IF NOT EXISTS employee_schedules (
    id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    schedule_id CHAR(36) NOT NULL,
    effective_date DATE NOT NULL,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY employee_effective (employee_id, effective_date),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (schedule_id) REFERENCES work_schedules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: projects (Projets)
CREATE TABLE IF NOT EXISTS projects (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    client_name VARCHAR(255),
    client_email VARCHAR(255),
    client_phone VARCHAR(50),
    budget DECIMAL(12,2),
    start_date DATE,
    end_date DATE,
    status ENUM('planned', 'in_progress', 'on_hold', 'completed', 'cancelled') DEFAULT 'planned',
    progress_percentage INT DEFAULT 0,
    manager_id CHAR(36),
    department ENUM('security', 'btp', 'administration', 'logistics', 'sales', 'other'),
    location TEXT,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY status (status),
    KEY manager_id (manager_id),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (manager_id) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: project_members (Membres de projet)
CREATE TABLE IF NOT EXISTS project_members (
    id CHAR(36) NOT NULL,
    project_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    role VARCHAR(50) DEFAULT 'member',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY project_employee (project_id, employee_id),
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: tasks (Tâches)
CREATE TABLE IF NOT EXISTS tasks (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    project_id CHAR(36),
    parent_task_id CHAR(36),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_to CHAR(36),
    created_by CHAR(36),
    status ENUM('todo', 'in_progress', 'in_review', 'completed', 'cancelled') DEFAULT 'todo',
    priority ENUM('low', 'normal', 'high', 'urgent') DEFAULT 'normal',
    due_date DATETIME,
    completed_at DATETIME,
    estimated_hours DECIMAL(5,2),
    actual_hours DECIMAL(5,2),
    tags JSON,
    attachments JSON,
    checklist JSON,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY project_id (project_id),
    KEY assigned_to (assigned_to),
    KEY status (status),
    KEY due_date (due_date),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to) REFERENCES employees(id) ON DELETE SET NULL,
    FOREIGN KEY (parent_task_id) REFERENCES tasks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: task_comments (Commentaires de tâches)
CREATE TABLE IF NOT EXISTS task_comments (
    id CHAR(36) NOT NULL,
    task_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    content TEXT NOT NULL,
    mentions JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY task_id (task_id),
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLES ANALYTICS (IVE)
-- ============================================================================

-- Table: ive_scores (Scores IVE)
CREATE TABLE IF NOT EXISTS ive_scores (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    score INT NOT NULL CHECK (score >= 0 AND score <= 100),
    productivity_score INT CHECK (productivity_score >= 0 AND productivity_score <= 100),
    discipline_score INT CHECK (discipline_score >= 0 AND discipline_score <= 100),
    reliability_score INT CHECK (reliability_score >= 0 AND reliability_score <= 100),
    impact_score INT CHECK (impact_score >= 0 AND impact_score <= 100),
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    trend INT DEFAULT 0,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY employee_id (employee_id),
    KEY period (period_start, period_end),
    KEY score (score),
    UNIQUE KEY employee_period (employee_id, period_start, period_end),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: ive_history (Historique IVE quotidien)
CREATE TABLE IF NOT EXISTS ive_history (
    id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    date DATE NOT NULL,
    score INT NOT NULL,
    productivity_score INT,
    discipline_score INT,
    reliability_score INT,
    impact_score INT,
    factors JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY employee_id (employee_id),
    UNIQUE KEY employee_date (employee_id, date),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLES CONFLITS & ARBITRAGE
-- ============================================================================

-- Table: conflicts (Conflits/Plaintes)
CREATE TABLE IF NOT EXISTS conflicts (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    complainant_id CHAR(36) NOT NULL,
    accused_id CHAR(36) NOT NULL,
    conflict_type ENUM('disciplinary', 'performance', 'harassment', 'theft', 'other') NOT NULL,
    description TEXT NOT NULL,
    incident_date DATE,
    incident_location TEXT,
    witnesses JSON,
    evidence JSON,
    status ENUM('new', 'in_review', 'awaiting_decision', 'resolved', 'appealed') DEFAULT 'new',
    ai_analysis JSON,
    ai_score INT,
    ai_recommendation TEXT,
    severity_score INT CHECK (severity_score >= 0 AND severity_score <= 100),
    assigned_to CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY status (status),
    KEY complainant_id (complainant_id),
    KEY accused_id (accused_id),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (complainant_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (accused_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_to) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: conflict_sanctions (Sanctions)
CREATE TABLE IF NOT EXISTS conflict_sanctions (
    id CHAR(36) NOT NULL,
    conflict_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    sanction_type ENUM('warning', 'suspension', 'demotion', 'termination') NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    is_appealed TINYINT(1) DEFAULT 0,
    appeal_reason TEXT,
    appeal_status VARCHAR(50) DEFAULT 'none',
    appeal_decision_at DATETIME,
    decided_by CHAR(36),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY conflict_id (conflict_id),
    FOREIGN KEY (conflict_id) REFERENCES conflicts(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (decided_by) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: conflict_timeline (Timeline des conflits)
CREATE TABLE IF NOT EXISTS conflict_timeline (
    id CHAR(36) NOT NULL,
    conflict_id CHAR(36) NOT NULL,
    action VARCHAR(100) NOT NULL,
    description TEXT,
    performed_by CHAR(36),
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY conflict_id (conflict_id),
    FOREIGN KEY (conflict_id) REFERENCES conflicts(id) ON DELETE CASCADE,
    FOREIGN KEY (performed_by) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLES VENTES
-- ============================================================================

-- Table: sales (Ventes)
CREATE TABLE IF NOT EXISTS sales (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    salesperson_id CHAR(36) NOT NULL,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255),
    client_phone VARCHAR(50),
    product_service VARCHAR(255) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'XOF',
    sale_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'completed',
    commission_rate DECIMAL(5,2),
    commission_amount DECIMAL(12,2),
    notes TEXT,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY salesperson_id (salesperson_id),
    KEY sale_date (sale_date),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (salesperson_id) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: sales_targets (Objectifs de vente)
CREATE TABLE IF NOT EXISTS sales_targets (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    target_amount DECIMAL(12,2) NOT NULL,
    achieved_amount DECIMAL(12,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    UNIQUE KEY employee_period (employee_id, period_start, period_end),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLES SUPPORT
-- ============================================================================

-- Table: notifications (Notifications)
CREATE TABLE IF NOT EXISTS notifications (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    user_id CHAR(36),
    employee_id CHAR(36),
    type ENUM('info', 'success', 'warning', 'error', 'alert') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSON,
    status ENUM('unread', 'read', 'archived') DEFAULT 'unread',
    action_url TEXT,
    expires_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at DATETIME,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY user_id (user_id),
    KEY status (status),
    KEY employee_id (employee_id),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: audit_logs (Logs d'audit)
CREATE TABLE IF NOT EXISTS audit_logs (
    id CHAR(36) NOT NULL,
    company_id CHAR(36),
    user_id CHAR(36),
    employee_id CHAR(36),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100),
    entity_id CHAR(36),
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    KEY user_id (user_id),
    KEY action (action),
    KEY entity (entity_type, entity_id),
    KEY created_at (created_at),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: settings (Paramètres globaux)
CREATE TABLE IF NOT EXISTS settings (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    `key` VARCHAR(100) NOT NULL,
    value JSON NOT NULL,
    description TEXT,
    updated_by CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY company_key (company_id, `key`),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: holidays (Jours fériés)
CREATE TABLE IF NOT EXISTS holidays (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    is_recurring TINYINT(1) DEFAULT 0,
    country VARCHAR(100) DEFAULT 'Senegal',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY company_id (company_id),
    UNIQUE KEY company_date (company_id, date),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- DONNÉES INITIALES
-- ============================================================================

-- Utilisateur admin par défaut (mot de passe: admin123 - à changer en production)
INSERT INTO users (id, email, password_hash, first_name, last_name, role) VALUES
('admin-001', 'admin@yasami.com', '$2b$10$YourHashedPasswordHere', 'Admin', 'Yasami', 'super_admin');

COMMIT;
