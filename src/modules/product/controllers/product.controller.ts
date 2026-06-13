import {
  Request,
  Response,
} from "express";

import { catchAsync } from "@/common/utils/catchAsync";

import { sendResponse } from "@/common/utils/sendResponse";

import { ProductService } from "../services/product.service";


// ==============================
// Create Product
// ==============================
const createProduct = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const result =
      await ProductService.createProduct({
        ...req.body,

        // Auto attach logged-in vendor/admin
        vendor: {
          connect: {
            id: req.user.userId,
          },
        },
      });

    sendResponse(res, {
      success: true,
      statusCode: 201,
      message:
        "Product created successfully",
      data: result,
    });
  }
);


// ==============================
// Get All Products
// ==============================
const getAllProducts = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const result =
      await ProductService.getAllProducts(
        req.query
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Products fetched successfully",
      data: result,
    });
  }
);


// ==============================
// Get Product
// slug OR id
// ==============================
const getProduct = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const identifier =
      req.params.identifier as string;

    const result =
      await ProductService.getProduct(
        identifier
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Product fetched successfully",
      data: result,
    });
  }
);


// ==============================
// Update Product
// ==============================
const updateProduct = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const id =
      req.params.id as string;
      console.log("Updating Product ID:", id);
    const result =
      await ProductService.updateProduct(
        id,
        req.body
      );
    console.log("Updated Product:", result);
    console.log("Request Body:", req.body);

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Product updated successfully",
      data: result,
    });
  }
);


// ==============================
// Delete Product
// ==============================
const deleteProduct = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const id =
      req.params.id as string;

    const result =
      await ProductService.deleteProduct(
        id
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Product deleted successfully",
      data: result,
    });
  }
);


// ==============================
// Export Controller
// ==============================
export const ProductController = {
  createProduct,
  getAllProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};