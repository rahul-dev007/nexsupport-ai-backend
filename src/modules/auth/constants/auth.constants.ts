// Refresh token cookie options
export const refreshTokenCookieOptions =
{
  httpOnly: true,

  secure: false,

  sameSite:
    "lax" as const,

  maxAge:
    7 *
    24 *
    60 *
    60 *
    1000,
};