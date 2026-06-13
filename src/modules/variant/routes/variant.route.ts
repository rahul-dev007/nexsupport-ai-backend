import express from "express";

import { auth } from "@/common/middlewares/auth";

import { checkBan } from "@/common/middlewares/checkBan";

import { requireRole } from "@/common/middlewares/requireRole";

import { validateRequest } from "@/common/middlewares/validateRequest";

import {
  productRateLimit,
} from "@/common/middlewares/rateLimit";

import { VariantController }
  from "../controllers/variant.controller";

import { VariantValidation }
  from "../validators/variant.validation";

const router = express.Router();


/*
|--------------------------------------------------------------------------
| Create Variant
| POST /api/v1/variants
|--------------------------------------------------------------------------
*/

router.post(
  "/",

  auth,

  checkBan,

  productRateLimit,

  requireRole(
    "ADMIN",
    "VENDOR"
  ),

  validateRequest(
    VariantValidation
      .createVariantSchema
  ),

  VariantController.createVariant
);


/*
|--------------------------------------------------------------------------
| Get Product Variants
| GET /api/v1/variants/products/:productId/variants
|--------------------------------------------------------------------------
*/

router.get(
  "/products/:productId/variants",

  checkBan,

  productRateLimit,

  VariantController.getProductVariants
);


/*
|--------------------------------------------------------------------------
| Update Variant
| PATCH /api/v1/variants/:id
|--------------------------------------------------------------------------
*/

router.patch(
  "/:id",

  auth,

  checkBan,

  productRateLimit,

  requireRole(
    "ADMIN",
    "VENDOR"
  ),

  validateRequest(
    VariantValidation
      .updateVariantSchema
  ),

  VariantController.updateVariant
);


/*
|--------------------------------------------------------------------------
| Delete Variant
| DELETE /api/v1/variants/:id
|--------------------------------------------------------------------------
*/

router.delete(
  "/:id",

  auth,

  checkBan,

  productRateLimit,

  requireRole(
    "ADMIN",
    "VENDOR"
  ),

  VariantController.deleteVariant
);


/*
|--------------------------------------------------------------------------
| Export Routes
|--------------------------------------------------------------------------
*/

export default router;