// backend/routes/performance.js
const express = require('express');
const { getPool, sql } = require('../db');

const router = express.Router();

// POST /api/performance - Add a new player performance record
router.post('/', async (req, res) => {
    // Extract data from request body
    const {
        playerId,
        matchId,
        goals = 0, // Default values if not provided
        assists = 0,
        yellowCards = 0,
        redCards = 0,
        pointsEarned = 0
    } = req.body;

    // Basic validation
    if (playerId == null || matchId == null) {
        return res.status(400).json({ message: 'PlayerID and MatchID are required.' });
    }
    const numPlayerId = parseInt(playerId, 10);
    const numMatchId = parseInt(matchId, 10);
    if (isNaN(numPlayerId) || isNaN(numMatchId)) {
        return res.status(400).json({ message: 'PlayerID and MatchID must be numbers.' });
    }

    try {
        const pool = await getPool();
        const request = pool.request();

        // Define input parameters for the INSERT statement
        request.input('PlayerID', sql.Int, numPlayerId);
        request.input('MatchID', sql.Int, numMatchId);
        request.input('Goals', sql.Int, parseInt(goals, 10) || 0);
        request.input('Assists', sql.Int, parseInt(assists, 10) || 0);
        request.input('YellowCards', sql.Int, parseInt(yellowCards, 10) || 0);
        request.input('RedCards', sql.Int, parseInt(redCards, 10) || 0);
        request.input('PointsEarned', sql.Int, parseInt(pointsEarned, 10) || 0);

        // Construct the INSERT query
        const query = `
      INSERT INTO PLAYER_PERFORMANCE
        (PlayerID, MatchID, Goals, Assists, YellowCards, RedCards, PointsEarned)
      VALUES
        (@PlayerID, @MatchID, @Goals, @Assists, @YellowCards, @RedCards, @PointsEarned);
    `;

        // Execute the query
        await request.query(query);

        res.status(201).json({ message: 'Player performance record created successfully.' });
    } catch (err) {
        console.error('Error inserting player performance:', err);
        // Handle potential errors like FK violation, unique constraint violation etc.
        if (err.number === 547) { // Foreign key violation
            return res.status(400).json({ message: 'Invalid PlayerID or MatchID.' });
        }
        if (err.number === 2627 || err.number === 2601) { // Unique constraint violation
            return res.status(409).json({ message: 'Performance record for this player in this match already exists.' });
        }
        res.status(500).json({ message: 'Error inserting data' });
    }
});

// --- Add GET endpoint for performance later if needed ---

module.exports = router;
