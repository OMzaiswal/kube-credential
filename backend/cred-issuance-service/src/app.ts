import express from 'express';
import cors from 'cors';
import issueRouter from './routes/issueRoutes';

const app = express();

const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({
    origin: frontendUrl,
    credentials: true
}))

app.use(express.json());

app.use("/issue", issueRouter)


export default app;