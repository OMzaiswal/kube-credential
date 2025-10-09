import { describe, it, expect, vi, beforeEach } from "vitest";
import { verifyCredential } from "../src/services/verificationService";
import { prisma } from "../src/db";

vi.mock("../src/db", () => ({
  prisma: {
    credential: {
      findUnique: vi.fn(),
    },
  },
}));

describe("verifyCredential()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return valid=true with details if credential exists", async () => {
    const mockRecord = {
      id: "892f6808-cfe5-44fa-8230-a715f0724554",
      issuedBY: "worker-issuance-1",
      issuedAt: "2025-10-07T11:19:21.528Z",
    };

    (prisma.credential.findUnique as any).mockResolvedValue(mockRecord);

    const result = await verifyCredential(mockRecord.id);

    expect(prisma.credential.findUnique).toHaveBeenCalledWith({
      where: { id: mockRecord.id },
    });
    expect(result).toEqual({
      valid: true,
      issuedBy: "worker-issuance-1",
      timestamp: "2025-10-07T11:19:21.528Z",
    });
  });

  it("should return valid=false and message if credential not found", async () => {
    (prisma.credential.findUnique as any).mockResolvedValue(null);

    const result = await verifyCredential("2f6808-cfe5-44fa-8230-a715f0724554");

    expect(prisma.credential.findUnique).toHaveBeenCalledWith({
      where: { id: "2f6808-cfe5-44fa-8230-a715f0724554" },
    });
    expect(result).toEqual({
      valid: false,
      message: "Credential not found",
    });
  });

  it("should throw an error if DB operation fails", async () => {
    (prisma.credential.findUnique as any).mockRejectedValue(
      new Error("DB error")
    );

    await expect(verifyCredential("any-id")).rejects.toThrow(
      "Something wrong with DB!!"
    );
  });
});
