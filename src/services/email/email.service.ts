import AppError from "@/common/errors/AppError";

import { resend } from "./esend.provider";

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

const sendEmail = async (
  payload: SendEmailOptions
) => {
  const { to, subject, html } =
    payload;

  const result =
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to,
      subject,
      html,
    });

  if (result.error) {
    throw new AppError(
      400,
      result.error.message
    );
  }

  return result.data;
};

export const EmailService = {
  sendEmail,
};