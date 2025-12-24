import { Pool } from 'pg';

const pool = new Pool({
    user: 'your_username',
    host: 'localhost',
    database: 'banyumas_football',
    password: 'your_password',
    port: 5432,
});

const connectDB = async () => {
    try {
        await pool.connect();
        console.log('Database connected successfully');
    } catch (err) {
        console.error('Database connection error', err);
        throw err;
    }
};

const queryDB = async (query: string, params: any[]) => {
    try {
        const res = await pool.query(query, params);
        return res.rows;
    } catch (err) {
        console.error('Database query error', err);
        throw err;
    }
};

export { connectDB, queryDB };