import { prisma } from "@/lib/prisma/prisma";

// Find user by email
export const findUserByEmail =
  async (email: string) => {
    return await prisma.user.findUnique({
      where: {
        email,
      },
    });
  };

// Create user
export const createUserIntoDB =
  async (payload: {
    name: string;
    email: string;
    password: string;
  }) => {
    return await prisma.user.create({
      data: payload,
    });
  };

  //logout user