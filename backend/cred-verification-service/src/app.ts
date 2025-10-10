import express from 'express';
import cors from 'cors';
import verificationRouter from './routes/verificationRoute';

const app = express();

const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({
    origin: frontendUrl,
    credentials: true
}))

app.use(express.json());

app.use("/verify", verificationRouter)


export default app;