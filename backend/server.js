import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import applicationRoutes from './routes/applicationRoutes.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ message: 'CareerTrack API is running' }));
app.use('/api/applications', applicationRoutes);

app.use(notFound);
app.use(errorHandler);

// Start listening only after the database is connected
await connectDB();
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
