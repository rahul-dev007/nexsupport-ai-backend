import { PrismaClient } from "@prisma/client";

// Extend global object
const globalForPrisma =
  globalThis as unknown as {
    prisma: PrismaClient | undefined;
  };

// Create singleton prisma instance
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error", "warn"],
  });

// Prevent multiple instances in dev
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}