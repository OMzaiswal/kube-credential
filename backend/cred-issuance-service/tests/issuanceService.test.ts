import { describe, it, expect, vi, beforeEach } from "vitest";
import { issueCredential } from "../src/services/issueService";
import { prisma } from "../src/db";
import { getWorkerId } from "../src/utils/workerInfo";

vi.mock("../src/db", () => ({
  prisma: {
    credential: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}));

vi.mock("../src/utils/workerInfo", () => ({
  getWorkerId: vi.fn(),
}));

describe("issueCredential()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should issue a new credential if it was not issued earlier", async () => {
    (prisma.credential.findUnique as any).mockResolvedValue(null);
    (getWorkerId as any).mockReturnValue("worker-issuance-1");
    (prisma.credential.create as any).mockResolvedValue({
      id: "1",
      name: "Om",
      email: "om@gmail.com",
      issuedBY: "worker-issuance-1",
      issuedAt: new Date("2025-10-09T04:35:26.260Z"),
    });

    const result = await issueCredential("Om", "om@gmail.com");

    expect(prisma.credential.findUnique).toHaveBeenCalledWith({
      where: { email: "om@gmail.com" },
    });
    expect(prisma.credential.create).toHaveBeenCalled();
    expect(getWorkerId).toHaveBeenCalled();
    expect(result.message).toBe("Credential issued by worker-issuance-1");
    expect(result.credential!.email).toBe("om@gmail.com");
  });

  it("should return already issued message if credential exists", async () => {
    (prisma.credential.findUnique as any).mockResolvedValue({
      id: "2",
      name: "Om",
      email: "om@gmail.com",
      issuedBY: "worker-issuance-1",
    });

    const result = await issueCredential("Om", "om@gmail.com");

    expect(prisma.credential.create).not.toHaveBeenCalled();
    expect(result).toEqual({
      message: "Credential is already issued",
      issuedBy: "worker-issuance-1",
    });
  });

  it("should throw an error if DB operation fails", async () => {
    (prisma.credential.findUnique as any).mockRejectedValue(new Error("DB down"));

    await expect(issueCredential("Om", "om@gmail.com")).rejects.toThrow(
      "Failed to issue credential due to DB Error"
    );
  });
});
