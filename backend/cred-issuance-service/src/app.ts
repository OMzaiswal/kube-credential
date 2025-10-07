import express from 'express';
import issueRouter from './routes/issueRoutes';

const app = express();

app.use(express.json());

app.use("/issue", issueRouter)


export default app;