import { Router } from "express";
import { issueCredHandler } from "../controllers/issueController";


const issueRouter = Router();

issueRouter.post('/', issueCredHandler);

export default issueRouter;