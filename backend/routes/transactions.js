// backend/routes/transactions.js
const express = require('express');
const { getPool } = require('../db');

const router = express.Router();

// GET /api/transactions - Fetch recent fantasy transactions
router.get('/transactions', async (req, res) => {
    try {
        const pool = await getPool();
        // Fetch top 50 most recent transactions
        const query = `
      SELECT TOP 50 *
      FROM FANTASY_TRANSACTION
      ORDER BY TransactionDate DESC, TransactionID DESC;
    `;
        const result = await pool.request().query(query);
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching fantasy transactions:', err);
        res.status(500).json({ message: 'Error fetching data' });
    }
});

// GET /api/transaction-log - Fetch recent transaction logs
router.get('/transaction-log', async (req, res) => {
    try {
        const pool = await getPool();
        // Fetch top 50 most recent log entries
        const query = `
      SELECT TOP 50 *
      FROM TransactionLog
      ORDER BY LoggedAt DESC, LogID DESC;
    `;
        const result = await pool.request().query(query);
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching transaction log:', err);
        res.status(500).json({ message: 'Error fetching data' });
    }
});

module.exports = router;
