import express from "express";

import { auth } from "@/common/middlewares/auth";

import { requireRole } from "@/common/middlewares/requireRole";

import { AnalyticsController }
  from "./analytics.controller";

const router = express.Router();
// ==============================
// Analytics Summary
router.get(
  "/summary",

  auth,

  requireRole(
    "ADMIN",
    "SUPPORT"
  ),

  AnalyticsController.getSummary
);

// ==============================
// Top Products
router.get(
  "/top-products",

  auth,

  requireRole(
    "ADMIN",
    "SUPPORT"
  ),

  AnalyticsController.getTopProducts
);

router.post(
  "/send-report",

  auth,

  requireRole(
    "ADMIN"
  ),

  AnalyticsController.sendDailyReport
);



export default router;