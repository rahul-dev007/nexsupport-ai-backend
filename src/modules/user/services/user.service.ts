import AppError
  from "@/common/errors/AppError";

import {
  findUserById,
  getAllUsersFromDB,
  UserRepository,
} from "../repositories/user.repository";


// ==============================
// Update Online Status
// ==============================
const updateOnlineStatus =
  async (
    userId: string,
    isOnline: boolean
  ) => {

    return UserRepository
      .updateOnlineStatus(
        userId,
        isOnline
      );
  };


// ==============================
// Get Current User
// ==============================
const getMeService =
  async (
    userId: string
  ) => {

    const user =
      await findUserById(
        userId
      );

    if (!user) {

      throw new AppError(
        404,
        "User not found"
      );
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      isOnline: user.isOnline,
      lastSeenAt: user.lastSeenAt,
    };
  };


// ==============================
// Get All Users
// ==============================
const getAllUsersService =
  async (
    currentUserId: string
  ) => {

    return getAllUsersFromDB(
      currentUserId
    );
  };


// ==============================
// Export Service
// ==============================
export const UserService = {

  getMeService,

  getAllUsersService,

  updateOnlineStatus,
};