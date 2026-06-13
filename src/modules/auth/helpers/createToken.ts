import {
  generateAccessToken,
  generateRefreshToken,
} from "@/common/utils/jwt";

// Create auth tokens
export const createToken = (
  user: {
    id: string;
    email: string;
    role: string;
  }
) => {
  // JWT payload
  const jwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  };

  // Generate tokens
  const accessToken =
    generateAccessToken(
      jwtPayload
    );

  const refreshToken =
    generateRefreshToken(
      jwtPayload
    );

  return {
    accessToken,
    refreshToken,
  };
};