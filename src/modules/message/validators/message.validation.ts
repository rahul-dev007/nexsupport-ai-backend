import { z } from "zod";

const sendMessageSchema = z.object({
  body: z.object({
    conversationId: z.string(),

    text: z.string().optional(),

    type: z.enum([
      "TEXT",
      "IMAGE",
      "VIDEO",
      "FILE",
      "PRODUCT",
      "SYSTEM",
    ]),
  }),
});

export const MessageValidation = {
  sendMessageSchema,
};