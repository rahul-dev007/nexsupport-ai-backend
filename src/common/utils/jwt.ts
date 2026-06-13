import jwt from "jsonwebtoken";

// Generate access token
export const generateAccessToken =
  (payload: object) => {
    return jwt.sign(
      payload,

      process.env
        .JWT_ACCESS_SECRET as string,

      {
        expiresIn: "10m",  //set 10m for production
      }
    );
  };

// Generate refresh token
export const generateRefreshToken =
  (payload: object) => {
    return jwt.sign(
      payload,

      process.env
        .JWT_REFRESH_SECRET as string,

      {
        expiresIn: "7d",
      }
    );
  };