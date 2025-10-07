import express from 'express';
import verificationRouter from './routes/verificationRoute';

const app = express();

app.use(express.json());

app.use("/verify", verificationRouter)


export default app;