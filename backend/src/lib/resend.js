import { Resend } from "resend";
import { ENV } from "./env.js";

let resendClient;

if (ENV.RESEND_API_KEY) {
  resendClient = new Resend(ENV.RESEND_API_KEY);
} else {
  // Provide a safe no-op client for development when API key is missing.
  // This prevents the app from crashing while preserving the email API shape.
  console.warn(
    "Warning: RESEND_API_KEY is not set. Email sending is disabled in this environment."
  );

  resendClient = {
    emails: {
      send: async (opts) => {
        console.warn("resend.emails.send called but RESEND_API_KEY is missing. Args:", opts);
        return { data: null, error: null };
      },
    },
  };
}

export { resendClient };

export const sender = {
  email: ENV.EMAIL_FROM,
  name: ENV.EMAIL_FROM_NAME,
};
