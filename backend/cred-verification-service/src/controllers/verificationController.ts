import { Request, Response } from "express";
import { verifyCredential } from "../services/verificationService";

export const verificationHandler = async (req: Request, res: Response) => {
    try {
        const { id } = req.body;
        const result = await verifyCredential(id);
        res.json(result);
    } catch (err: any) {
        res.status(500).json({ error: err.message })
    }

}