import { Router } from "express";
import { verificationHandler } from "../controllers/verificationController";

const verificationRouter = Router();

verificationRouter.post('/', verificationHandler);

export default verificationRouter;