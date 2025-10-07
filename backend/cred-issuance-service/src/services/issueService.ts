import { prisma } from "../db"
import { getWorkerId } from "../utils/workerInfo";


export const issueCredential = async ( name: string, email: string ) => {
    try {
        const existing = await prisma.credential.findUnique({ where: { email }});
        if (existing) {
            return { message: 'Credential is already issued', issuedBy: existing.issuedBY };
        }

        const workerId = getWorkerId();

        const newCredential = await prisma.credential.create({
            data: {
                name,
                email,
                issuedBY: workerId
            }
        });
        return { message: `Credential issued by ${ workerId }`, credential: newCredential }
    } catch(err: any) {
        throw new Error("Failed to issue credential due to DB Error");
    }

}