/**
 * Routes Employees
 */

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');

// Middleware d'authentification
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token manquant' });
  
  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token invalide' });
  }
};

// Récupérer tous les employés d'une entreprise
router.get('/:companyId', authMiddleware, async (req, res) => {
  try {
    const { companyId } = req.params;

    const [employees] = await db.query(
      `SELECT e.*, u.email, u.phone 
       FROM employees e
       LEFT JOIN users u ON e.user_id = u.id
       WHERE e.company_id = ? AND e.deleted_at IS NULL
       ORDER BY e.created_at DESC`,
      [companyId]
    );

    res.json({ employees });
  } catch (error) {
    console.error('Erreur récupération employés:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Créer un employé
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { 
      company_id, first_name, last_name, email, phone, 
      hire_date, role, department, manager_id, salary 
    } = req.body;

    const id = uuidv4();

    await db.query(
      `INSERT INTO employees (id, company_id, first_name, last_name, email, phone, hire_date, role, department, manager_id, salary)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, company_id, first_name, last_name, email, phone, hire_date, role, department, manager_id, salary]
    );

    res.status(201).json({ message: 'Employé créé', id });
  } catch (error) {
    console.error('Erreur création employé:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Mettre à jour un employé
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { first_name, last_name, email, phone, role, department, status, salary } = req.body;

    await db.query(
      `UPDATE employees 
       SET first_name = ?, last_name = ?, email = ?, phone = ?, role = ?, department = ?, status = ?, salary = ?
       WHERE id = ?`,
      [first_name, last_name, email, phone, role, department, status, salary, req.params.id]
    );

    res.json({ message: 'Employé mis à jour' });
  } catch (error) {
    console.error('Erreur mise à jour employé:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Supprimer un employé (soft delete)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await db.query(
      'UPDATE employees SET deleted_at = NOW() WHERE id = ?',
      [req.params.id]
    );

    res.json({ message: 'Employé supprimé' });
  } catch (error) {
    console.error('Erreur suppression employé:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
