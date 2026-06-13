import {
  NextFunction,
  Request,
  Response,
} from "express";

import AppError from "../errors/AppError";


// ==============================
// Role Authorization Middleware
// ==============================
export const requireRole =
  (...roles: string[]) =>
  (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    // Current logged-in user role
    const userRole = req.user?.role;

    // Check allowed roles
    if (!roles.includes(userRole)) {

      throw new AppError(
        403,
        "Forbidden Access"
      );
    }

    next();
  };