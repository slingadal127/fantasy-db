const express = require('express');
const { getPool, sql } = require('../db');

const router = express.Router();

// GET /api/gameweeks/:gameweekId/performance - Get performance for a specific gameweek
router.get('/:gameweekId/performance', async (req, res) => {
    const { gameweekId } = req.params;
    const gwId = parseInt(gameweekId, 10);

    if (isNaN(gwId)) {
        return res.status(400).json({ message: 'Invalid GameWeekID provided.' });
    }

    try {
        const pool = await getPool();
        const request = pool.request();

        // Add input parameter for the stored procedure
        request.input('GameWeekID', sql.Int, gwId);

        // Execute the stored procedure
        const result = await request.execute('GetPlayerPerformance');

        // The SP returns the performance records directly
        res.json(result.recordset);

    } catch (err) {
        console.error(`Error executing GetPlayerPerformance for GameWeekID ${gwId}:`, err);
        res.status(500).json({ message: 'Error fetching gameweek performance' });
    }
});

module.exports = router;
