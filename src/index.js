import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDb } from './lib/connectDb.js';
import { authRouter } from './routes/auth.routes.js';
import { policiesRouter } from './routes/policies.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
const port = Number(process.env.PORT ?? 5000);

app.use('/api/auth', authRouter);
app.use('/api/policies', policiesRouter);

await connectDb(process.env.MONGODB_URI);

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));