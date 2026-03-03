// backend/db.js
const sql = require('mssql');

// Database Configuration (Consider using environment variables for sensitive data)
const dbConfig = {
    user: 'sa',
    password: 'XXakshitXX123!',
    server: 'localhost',
    database: 'FantasyFootball',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};
// Create a global pool variable (initialized to null)
let pool = null;

// Function to establish the database connection pool
async function connectDB() {
    if (pool) return pool; // Return existing pool if already connected
    try {
        console.log('Attempting to connect to the database...');
        pool = await sql.connect(dbConfig);
        console.log('Database connection successful!');
        return pool;
    } catch (err) {
        console.error('Database connection failed:', err);
        pool = null; // Reset pool on failure
        throw err; // Re-throw error to be caught by caller
    }
}

// Function to get the connection pool (ensures connection is attempted)
async function getPool() {
    if (!pool) {
        return await connectDB();
    }
    return pool;
}

// Function to close the connection pool
async function closePool() {
    if (pool) {
        try {
            await pool.close();
            pool = null;
            console.log('Database connection pool closed.');
        } catch (err) {
            console.error('Error closing database pool:', err);
            pool = null; // Ensure pool is reset even on error
        }
    }
}

// Export the functions needed by other modules
module.exports = {
    getPool,
    closePool,
    sql // Export sql object itself if needed for types etc.
};
