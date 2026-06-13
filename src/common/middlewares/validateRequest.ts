import {
  NextFunction,
  Request,
  Response,
} from "express";

import { ZodSchema } from "zod";


// ==============================
// Validate Request Middleware
// ==============================
export const validateRequest =
  (schema: ZodSchema) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    try {

      // Validate request data
      const parsedData: any =
        await schema.parseAsync({
          body: req.body,
          params: req.params,
          query: req.query,
        });

      // Replace validated body
      req.body = parsedData.body;

      // Replace validated params
      req.params = parsedData.params;

      // DO NOT overwrite req.query
      // Express query is readonly

      next();

    } catch (error) {

      next(error);
    }
  };