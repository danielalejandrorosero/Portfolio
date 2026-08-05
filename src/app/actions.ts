"use server";

import { Resend } from "resend";

export type ContactFormState = { success: boolean; message: string };

const OWNER_EMAIL = "alexandernino0308@gmail.com";
// Resend requires sending "from" a verified domain. Until a custom domain is
// verified in the Resend dashboard, `onboarding@resend.dev` is Resend's own
// sandbox sender and works out of the box for delivering to the account
// owner's email. Override via RESEND_FROM_EMAIL once a real domain is set up.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

const NAME_MAX_LENGTH = 100;
const MESSAGE_MIN_LENGTH = 10;
const MESSAGE_MAX_LENGTH = 5000;

// Simple, pragmatic email shape check — not RFC 5322 exhaustive, just enough
// to reject obviously malformed input server-side.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "")
    .trim()
    .replace(/[\r\n]+/g, " ");
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name) {
    return { success: false, message: "Please enter your name." };
  }
  if (name.length > NAME_MAX_LENGTH) {
    return {
      success: false,
      message: `Name must be ${NAME_MAX_LENGTH} characters or fewer.`,
    };
  }

  if (!email) {
    return { success: false, message: "Please enter your email address." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  if (!message) {
    return { success: false, message: "Please enter a message." };
  }
  if (message.length < MESSAGE_MIN_LENGTH) {
    return {
      success: false,
      message: `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`,
    };
  }
  if (message.length > MESSAGE_MAX_LENGTH) {
    return {
      success: false,
      message: `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(
      "submitContactForm: RESEND_API_KEY is not configured in the environment."
    );
    return {
      success: false,
      message:
        "The contact form isn't configured yet on this deployment. Please reach out directly by email in the meantime.",
    };
  }

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  try {
    const { error } = await resend.emails.send({
      from: `Portfolio Contact Form <${FROM_EMAIL}>`,
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `New contact form message from ${name}`,
      text: `New message from the portfolio contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div>
          <p>New message from the portfolio contact form.</p>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("submitContactForm: Resend API returned an error", error);
      return {
        success: false,
        message:
          "Something went wrong sending your message. Please try again in a moment.",
      };
    }

    return {
      success: true,
      message: "Thanks for reaching out — I'll get back to you soon.",
    };
  } catch (err) {
    console.error("submitContactForm: unexpected error sending email", err);
    return {
      success: false,
      message:
        "Something went wrong sending your message. Please try again in a moment.",
    };
  }
}
