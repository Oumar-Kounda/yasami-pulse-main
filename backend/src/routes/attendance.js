/**
 * Routes Attendance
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

// Récupérer les pointages du jour
router.get('/today/:companyId', authMiddleware, async (req, res) => {
  try {
    const { companyId } = req.params;
    const date = req.query.date || new Date().toISOString().split('T')[0];

    const [records] = await db.query(
      `SELECT ar.*, 
        e.first_name, e.last_name, e.email, e.department,
        z.name as zone_name, z.code as zone_code
       FROM attendance_records ar
       LEFT JOIN employees e ON ar.employee_id = e.id
       LEFT JOIN zones z ON ar.zone_id = z.id
       WHERE ar.company_id = ? AND ar.date = ?
       ORDER BY ar.check_in_time ASC`,
      [companyId, date]
    );

    res.json({ records });
  } catch (error) {
    console.error('Erreur récupération pointages:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Statistiques de présence
router.get('/stats/:companyId', authMiddleware, async (req, res) => {
  try {
    const { companyId } = req.params;
    const date = req.query.date || new Date().toISOString().split('T')[0];

    const [records] = await db.query(
      'SELECT status FROM attendance_records WHERE company_id = ? AND date = ?',
      [companyId, date]
    );

    const stats = {
      present: 0,
      late: 0,
      absent: 0,
      excused: 0,
      total: records.length,
      rate: 0
    };

    records.forEach(r => {
      if (r.status === 'present') stats.present++;
      else if (r.status === 'late') stats.late++;
      else if (r.status === 'absent') stats.absent++;
      else if (r.status === 'excused') stats.excused++;
    });

    stats.rate = stats.total > 0 
      ? Math.round(((stats.present + stats.late) / stats.total) * 100)
      : 0;

    res.json({ stats });
  } catch (error) {
    console.error('Erreur statistiques:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Check-in
router.post('/checkin', authMiddleware, async (req, res) => {
  try {
    const { employee_id, zone_id, latitude, longitude, qr_code } = req.body;
    
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString();
    const id = uuidv4();

    // Récupérer company_id depuis l'employé
    const [employees] = await db.query(
      'SELECT company_id FROM employees WHERE id = ?',
      [employee_id]
    );

    if (employees.length === 0) {
      return res.status(404).json({ error: 'Employé non trouvé' });
    }

    const company_id = employees[0].company_id;

    await db.query(
      `INSERT INTO attendance_records (id, company_id, employee_id, zone_id, date, check_in_time, status, latitude, longitude, qr_code)
       VALUES (?, ?, ?, ?, ?, ?, 'present', ?, ?, ?)`,
      [id, company_id, employee_id, zone_id, today, now, latitude, longitude, qr_code]
    );

    res.status(201).json({ message: 'Check-in enregistré', id });
  } catch (error) {
    console.error('Erreur check-in:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Check-out
router.put('/checkout/:id', authMiddleware, async (req, res) => {
  try {
    const now = new Date().toISOString();

    await db.query(
      'UPDATE attendance_records SET check_out_time = ? WHERE id = ?',
      [now, req.params.id]
    );

    res.json({ message: 'Check-out enregistré' });
  } catch (error) {
    console.error('Erreur check-out:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Récupérer les zones
router.get('/zones/:companyId', authMiddleware, async (req, res) => {
  try {
    const { companyId } = req.params;

    const [zones] = await db.query(
      'SELECT * FROM zones WHERE company_id = ? AND is_active = 1 ORDER BY name',
      [companyId]
    );

    res.json({ zones });
  } catch (error) {
    console.error('Erreur zones:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
