import { prisma }
  from "@/lib/prisma/prisma";

// Find user by id
export const findUserById =
  async (id: string) => {

    return prisma.user.findUnique({
      where: {
        id,
      },
    });
  };


// Get all users
export const getAllUsersFromDB =
  async (
    currentUserId: string
  ) => {

    return prisma.user.findMany({

      where: {
        id: {
          not: currentUserId,
        },
      },

      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        isOnline: true,
        role: true,
      },
    });
  };


// Update Online Status
export const updateOnlineStatus =
  async (
    userId: string,
    isOnline: boolean
  ) => {

    return prisma.user.update({

      where: {
        id: userId,
      },

      data: {

        isOnline,

        lastSeenAt:
          isOnline
            ? null
            : new Date(),
      },
    });
  };


// Export Repository
export const UserRepository = {

  findUserById,

  getAllUsersFromDB,

  updateOnlineStatus,
};