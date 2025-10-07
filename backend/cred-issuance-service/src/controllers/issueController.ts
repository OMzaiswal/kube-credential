import { Request, Response } from "express";
import { issueCredential } from "../services/issueService";

export const issueCredHandler = async (req: Request, res: Response) => {
    try {
        const { name, email } = req.body;
        const result = await issueCredential(name, email);
        res.json(result);
    } catch (err: any) {
        res.status(500).json({ error: err.message })
    }
}