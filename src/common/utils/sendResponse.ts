// src/common/utils/sendResponse.ts

import { Response } from "express";

// Generic response type
type TResponse<T> = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
};

// Reusable response function
export const sendResponse = <T>(
  res: Response,
  data: TResponse<T>
) => {
  res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    data: data.data,
  });
};