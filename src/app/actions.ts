"use server";

import { Resend } from "resend";

export type ContactFormState = { success: boolean; message: string };

const OWNER_EMAIL = "danielalejandroroseroortiz80@gmail.com";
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
    return { success: false, message: "Por favor ingresa tu nombre." };
  }
  if (name.length > NAME_MAX_LENGTH) {
    return {
      success: false,
      message: `El nombre debe tener ${NAME_MAX_LENGTH} caracteres o menos.`,
    };
  }

  if (!email) {
    return {
      success: false,
      message: "Por favor ingresa tu correo electrónico.",
    };
  }
  if (!EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: "Por favor ingresa un correo electrónico válido.",
    };
  }

  if (!message) {
    return { success: false, message: "Por favor ingresa un mensaje." };
  }
  if (message.length < MESSAGE_MIN_LENGTH) {
    return {
      success: false,
      message: `El mensaje debe tener al menos ${MESSAGE_MIN_LENGTH} caracteres.`,
    };
  }
  if (message.length > MESSAGE_MAX_LENGTH) {
    return {
      success: false,
      message: `El mensaje debe tener ${MESSAGE_MAX_LENGTH} caracteres o menos.`,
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
        "El formulario de contacto aún no está configurado en este despliegue. Mientras tanto, escríbeme directamente por correo.",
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
      subject: `Nuevo mensaje del formulario de contacto de ${name}`,
      text: `Nuevo mensaje desde el formulario de contacto del portafolio.\n\nNombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`,
      html: `
        <div>
          <p>Nuevo mensaje desde el formulario de contacto del portafolio.</p>
          <p><strong>Nombre:</strong> ${safeName}</p>
          <p><strong>Correo:</strong> ${safeEmail}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("submitContactForm: Resend API returned an error", error);
      return {
        success: false,
        message:
          "Algo salió mal al enviar tu mensaje. Por favor intenta de nuevo en un momento.",
      };
    }

    return {
      success: true,
      message: "Gracias por escribir — te responderé pronto.",
    };
  } catch (err) {
    console.error("submitContactForm: unexpected error sending email", err);
    return {
      success: false,
      message:
        "Algo salió mal al enviar tu mensaje. Por favor intenta de nuevo en un momento.",
    };
  }
}
