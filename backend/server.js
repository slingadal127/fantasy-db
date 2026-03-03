// backend/server.js
const express = require('express');
const cors = require('cors');
const { getPool, closePool } = require('./db'); // Import DB functions
const playerRoutes = require('./routes/players'); // Import player routes
const viewRoutes = require('./routes/views'); // Import view routes
const performanceRoutes = require('./routes/performance'); // Import view routes
const transactionsRoutes = require('./routes/transactions'); // Import view routes
const gameweekRoutes = require('./routes/gameweeks'); // Import view routes

const app = express();
const PORT = process.env.PORT || 3010; // Use port 3010

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON request bodies

// Mount Routers
app.use('/api/players', playerRoutes);
app.use('/api/views', viewRoutes);
app.use('/api/performance', performanceRoutes);
app.use('/api/gameweeks', gameweekRoutes);
// Txns routes
app.use('/api', transactionsRoutes);

// Root route (optional)
app.get('/', (req, res) => {
    res.send('Fantasy Football UI - Backend API is running!');
});

// Start server function
async function startServer() {
    try {
        await getPool(); // Initialize DB pool
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
}

// Graceful shutdown handler
async function shutdown() {
    console.log('Shutting down server and closing DB pool...');
    // Add server closing logic here if needed (e.g., server.close())
    await closePool();
    process.exit(0);
}

// Start the server
startServer();

// Listen for shutdown signals
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
