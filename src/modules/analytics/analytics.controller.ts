import { Request, Response } from "express";

import { catchAsync } from "@/common/utils/catchAsync";
import { sendResponse } from "@/common/utils/sendResponse";

import { AnalyticsService } from "./analytics.service";


// ==============================
// Get Analytics Summary
// ==============================

const getSummary = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const result =
      await AnalyticsService.getSummary();

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Analytics fetched successfully",
      data: result,
    });
  }
);

// ==============================
// Get Top Products
// ==============================

const getTopProducts =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {

      const result =
        await AnalyticsService.getTopProducts();

      sendResponse(res, {
        success: true,
        statusCode: 200,
        message:
          "Top products fetched successfully",
        data: result,
      });
    }
  );

// ==============================
// Send Daily Report
// ==============================

const sendDailyReport =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {

      const result =
        await AnalyticsService.sendDailyReport();

      sendResponse(res, {
        success: true,
        statusCode: 200,
        message:
          "Daily report sent successfully",
        data: result,
      });
    }
  );




export const AnalyticsController = {
  getSummary,
  getTopProducts,
  sendDailyReport,
 
}; 