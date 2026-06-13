import { z } from "zod";

// ==============================
// Mark Notification As Read
// ==============================

const markAsReadSchema = z.object({
  params: z.object({
    id: z
      .string()
      .cuid("Invalid notification id"),
  }),
});

// ==============================
// Export Validation
// ==============================

export const NotificationValidation = {
  markAsReadSchema,
};