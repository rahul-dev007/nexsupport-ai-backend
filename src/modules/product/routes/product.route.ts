import express from "express";

import { auth } from "@/common/middlewares/auth";

import { requireRole } from "@/common/middlewares/requireRole";

import { validateRequest } from "@/common/middlewares/validateRequest";

import { checkBan } from "@/common/middlewares/checkBan";

import {
  productRateLimit,
} from "@/common/middlewares/rateLimit";

import { ProductController }
  from "../controllers/product.controller";

import { ProductValidation }
  from "../validators/product.validation";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Create Product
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
    ProductValidation.createProductSchema
  ),

  ProductController.createProduct
);

/*
|--------------------------------------------------------------------------
| Get All Products
|--------------------------------------------------------------------------
*/

router.get(
  "/",

  checkBan,

  productRateLimit,

  ProductController.getAllProducts
);

/*
|--------------------------------------------------------------------------
| Get Product
|--------------------------------------------------------------------------
*/

router.get(
  "/:identifier",

  checkBan,

  productRateLimit,

  ProductController.getProduct
);

/*
|--------------------------------------------------------------------------
| Update Product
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
    ProductValidation.updateProductSchema
  ),

  ProductController.updateProduct
);

/*
|--------------------------------------------------------------------------
| Delete Product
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

  ProductController.deleteProduct
);

/*
|--------------------------------------------------------------------------
| Export Routes
|--------------------------------------------------------------------------
*/

export default router;