import express from 'express';
import bodyParser from 'body-parser';
import teamsRoutes from './routes/teams';
import infoRoutes from './routes/info';
import authRoutes from './routes/auth';
import cors from 'cors';
import adminRoutes from './routes/admin';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use('/api/teams', teamsRoutes);
app.use('/api/info', infoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});