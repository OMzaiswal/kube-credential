import { prisma } from "../db"

export const verifyCredential = async (id: string) => {
    try {
        const record = await prisma.credential.findUnique({ where: { id }});
        if (!record) {
            return { valid: false, message: 'Credential not found'}
        }
        return {
            valid: true,
            issuedBy: record.issuedBY,
            timestamp: record.issuedAt
        }
    } catch(err: any) {
        throw new Error('Something wrong with DB!!');
    }
}