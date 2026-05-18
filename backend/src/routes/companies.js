/**
 * Routes Companies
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

// Récupérer toutes les entreprises
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [companies] = await db.query(
      'SELECT * FROM companies WHERE deleted_at IS NULL ORDER BY created_at DESC'
    );

    res.json({ companies });
  } catch (error) {
    console.error('Erreur récupération entreprises:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Récupérer une entreprise par ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [companies] = await db.query(
      'SELECT * FROM companies WHERE id = ? AND deleted_at IS NULL',
      [req.params.id]
    );

    if (companies.length === 0) {
      return res.status(404).json({ error: 'Entreprise non trouvée' });
    }

    res.json({ company: companies[0] });
  } catch (error) {
    console.error('Erreur récupération entreprise:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Créer une entreprise
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, slug, email, sector, country } = req.body;

    const id = uuidv4();

    await db.query(
      `INSERT INTO companies (id, name, slug, email, sector, country)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, name, slug, email, sector, country]
    );

    res.status(201).json({ message: 'Entreprise créée', id });
  } catch (error) {
    console.error('Erreur création entreprise:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Mettre à jour une entreprise
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, slug, email, sector, employee_count } = req.body;

    await db.query(
      `UPDATE companies 
       SET name = ?, slug = ?, email = ?, sector = ?, employee_count = ?
       WHERE id = ?`,
      [name, slug, email, sector, employee_count, req.params.id]
    );

    res.json({ message: 'Entreprise mise à jour' });
  } catch (error) {
    console.error('Erreur mise à jour entreprise:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
