import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { EmailAPIError } from "@lovable.dev/email-js";
import { sendConsultationEmail, type ConsultationFormData } from "./email-templates/send-email";

const consultationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  category: z.string().optional(),
  painPoint: z.string().optional(),
  details: z.string().optional(),
});

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((data) => consultationSchema.parse(data))
  .handler(async ({ data }) => {
    try {
      await sendConsultationEmail(data as ConsultationFormData);
      return { success: true, delivered: true };
    } catch (error) {
      const errorCode =
        typeof error === "object" && error !== null && "code" in error
          ? (error as { code: unknown }).code
          : null;

      console.error(
        "Consultation email failed:",
        error instanceof Error ? error.message : String(error),
        "code:",
        errorCode,
        "type:",
        error instanceof EmailAPIError ? "EmailAPIError" : typeof error,
      );

      if (
        errorCode === "domain_not_verified" ||
        errorCode === "emails_disabled" ||
        errorCode === "missing_sender_domain"
      ) {
        console.warn(
          `Consultation form submitted but email not delivered: ${errorCode}. ` +
            `Recipient: Janet@myvelogo.com`,
        );
        return { success: true, delivered: false, reason: String(errorCode) };
      }

      throw new Error("Failed to send your message. Please try again or contact us directly.");
    }
  });
