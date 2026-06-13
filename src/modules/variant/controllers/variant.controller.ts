import {
    Request,
    Response,
} from "express";

import httpStatus from "http-status";

import { catchAsync } from "@/common/utils/catchAsync";

import { sendResponse } from "@/common/utils/sendResponse";
import { VariantRepository } from "../repositories/variant.repository";

import { VariantService }
    from "../services/variant.service";


// ==============================
// Create Variant
// ==============================
const createVariant =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const user =
            req.user;

        const result =
            await VariantService.createVariant(
                req.body,
                user.userId
            );

        sendResponse(res, {
            success: true,

            statusCode:
                httpStatus.CREATED,

            message:
                "Variant created successfully.",

            data: result,
        });
    });


// ==============================
// Get Product Variants
// ==============================
const getProductVariants =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const productId =
            req.params.productId as string;

        const result =
            await VariantService
                .getProductVariants(
                    productId
                );

        sendResponse(res, {
            success: true,

            statusCode:
                httpStatus.OK,

            message:
                "Variants retrieved successfully.",

            data: result,
        });
    });


// ==============================
// Update Variant
// ==============================
const updateVariant =
  catchAsync(async (
    req: Request,
    res: Response
  ) => {

    const result =
      await VariantRepository.updateVariant(
        req.params.id as string,
        req.body
      );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message:
        "Variant updated successfully.",
      data: result,
    });
  });
// ==============================
// Delete Variant
// ==============================
const deleteVariant =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const user =
            req.user;

        const id =
            req.params.id as string;

        const result =
            await VariantService.deleteVariant(
                id,
                user.userId
            );

        sendResponse(res, {
            success: true,

            statusCode:
                httpStatus.OK,

            message:
                "Variant deleted successfully.",

            data: result,
        });
    });


// ==============================
// Export Controller
// ==============================
export const VariantController = {
    createVariant,

    getProductVariants,

    updateVariant,

    deleteVariant,
};