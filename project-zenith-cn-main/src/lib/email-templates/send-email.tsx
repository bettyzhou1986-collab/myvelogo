import { render } from "@react-email/render";
import { sendLovableEmail, EmailAPIError } from "@lovable.dev/email-js";
import ConsultationRequestEmail from "./consultation-request";

const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
const SENDER_DOMAIN = process.env.EMAIL_SENDER_DOMAIN || "notify.myvelogo.com";
const FROM_EMAIL = process.env.EMAIL_FROM || "website@myvelogo.com";
const RECIPIENT_EMAIL = process.env.EMAIL_RECIPIENT || "Janet@myvelogo.com";

export interface ConsultationFormData {
  name: string;
  email: string;
  category?: string;
  painPoint?: string;
  details?: string;
}

export async function sendConsultationEmail(data: ConsultationFormData) {
  if (!LOVABLE_API_KEY) {
    throw new Error("LOVABLE_API_KEY is not configured");
  }

  const html = await render(
    <ConsultationRequestEmail
      name={data.name}
      email={data.email}
      category={data.category}
      painPoint={data.painPoint}
      details={data.details}
    />,
  );

  const text = await render(
    <ConsultationRequestEmail
      name={data.name}
      email={data.email}
      category={data.category}
      painPoint={data.painPoint}
      details={data.details}
    />,
    { plainText: true },
  );

  const result = await sendLovableEmail(
    {
      to: RECIPIENT_EMAIL,
      from: FROM_EMAIL,
      sender_domain: SENDER_DOMAIN,
      subject: `New consultation request from ${data.name}`,
      html,
      text,
      reply_to: data.email,
      purpose: "transactional",
      label: "consultation-request",
    },
    { apiKey: LOVABLE_API_KEY },
  );

  return result;
}
