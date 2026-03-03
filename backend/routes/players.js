// backend/routes/players.js
const express = require('express');
const { getPool, sql } = require('../db'); // Import sql object for data types

const router = express.Router();

// GET /api/players - Fetch players
router.get('/', async (req, res) => {
    try {
        const pool = await getPool();
        // Modified query to call UDFs
        const query = `
        SELECT TOP 50
            PlayerID, Name, Position, ClubID, Value,
            dbo.GetTotalGoals(PlayerID) AS TotalGoals,
            dbo.GetPlayerAveragePoints(PlayerID) AS AveragePoints
        FROM PLAYER
        ORDER BY Name;
      `;
        const result = await pool.request().query(query);
        res.json(result.recordset);
    } catch (err) {
        console.error('Error fetching players with UDFs:', err);
        res.status(500).json({ message: 'Error fetching data' });
    }
});

// PUT /api/players/:id/value - Update player value using stored procedure
router.put('/:id/value', async (req, res) => {
    const { id } = req.params; // Get PlayerID from URL parameter
    const { value } = req.body; // Get new value from request body

    // Basic validation
    const playerId = parseInt(id, 10);
    const newValue = parseInt(value, 10);

    if (isNaN(playerId) || isNaN(newValue) || newValue <= 0) {
        return res.status(400).json({ message: 'Invalid PlayerID or Value provided.' });
    }

    try {
        const pool = await getPool();
        const request = pool.request();

        // Add input parameters for the stored procedure
        request.input('PlayerID', sql.Int, playerId);
        request.input('NewValue', sql.Int, newValue);

        // Execute the stored procedure
        const result = await request.execute('UpdatePlayerValue');

        // Check the result message from the stored procedure (assuming it's in the first column of the first row)
        const message = result.recordset?.[0]?.[Object.keys(result.recordset[0])[0]];

        if (message === 'No player found with the specified PlayerID.') {
            return res.status(404).json({ message });
        }
        if (message === 'Player value updated successfully.') {
            return res.status(200).json({ message });
        }

        // Fallback response if SP message isn't as expected but no error occurred
        res.status(200).json({ message: 'Update executed, but response message unclear.', result });

    } catch (err) {
        console.error(`Error executing UpdatePlayerValue for PlayerID ${playerId}:`, err);
        res.status(500).json({ message: 'Error updating player value' });
    }
});


router.get('/compare', async (req, res) => {
    const { player1Id, player2Id, seasonId } = req.query; // Get IDs from query params

    const p1Id = parseInt(player1Id, 10);
    const p2Id = parseInt(player2Id, 10);
    const sId = parseInt(seasonId, 10);

    if (isNaN(p1Id) || isNaN(p2Id) || isNaN(sId)) {
        return res.status(400).json({ message: 'Valid Player1ID, Player2ID, and SeasonID are required.' });
    }

    try {
        const pool = await getPool();
        const request = pool.request();

        request.input('Player1ID', sql.Int, p1Id);
        request.input('Player2ID', sql.Int, p2Id);
        request.input('SeasonID', sql.Int, sId);

        const result = await request.execute('ComparePlayers');

        // SP returns rows for each player being compared
        res.json(result.recordset);

    } catch (err) {
        console.error(`Error executing ComparePlayers:`, err);
        res.status(500).json({ message: 'Error comparing players' });
    }
});


module.exports = router;
