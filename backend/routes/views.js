// backend/routes/views.js
const express = require('express');
const { getPool } = require('../db'); // Import the getPool function

const router = express.Router();

// GET /api/views/player-performance - Fetch data from ViewPlayerPerformance
router.get('/player-performance', async (req, res) => {
    try {
        const pool = await getPool();
        // Consider adding ORDER BY or TOP clauses if needed for large views
        const result = await pool.request().query('SELECT * FROM ViewPlayerPerformance');
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching from ViewPlayerPerformance:', err);
        res.status(500).json({ message: 'Error fetching data' });
    }
});

// GET /api/views/top-teams - Fetch data from TopTeamsView
router.get('/top-teams', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query('SELECT * FROM TopTeamsView ORDER BY SeasonName, TeamRank'); // Added ordering
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching from TopTeamsView:', err);
        res.status(500).json({ message: 'Error fetching data' });
    }
});

// GET /api/views/budget-management - Fetch data from BudgetManagementView
router.get('/budget-management', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query('SELECT * FROM BudgetManagementView ORDER BY TeamName'); // Added ordering
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching from BudgetManagementView:', err);
        res.status(500).json({ message: 'Error fetching data' });
    }
});

// --- Add routes for other views if needed ---

module.exports = router;
