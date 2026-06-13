// Zod validation library
import { z } from "zod";

// Register validation schema
export const registerValidationSchema =
  z.object({
    name: z
      .string()
      .min(2, "Name is too short"),

    email: z.email(),

    password: z
      .string()
      .min(
        6,
        "Password must be at least 6 characters"
      ),
  });

// Login validation schema
export const loginValidationSchema =
  z.object({
    email: z.email(),

    password: z
      .string()
      .min(
        6,
        "Password must be at least 6 characters"
      ),
  });