import nodemailer from "nodemailer";
import { requireAdmin } from "@/lib/admin-auth";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-utils";
import { sendEmail } from "@/lib/email";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

/** Admin only: checks the SMTP settings and sends a test email so delivery problems are visible. */
export async function POST(req: Request) {
  try {
    const { admin, error } = await requireAdmin();
    if (!admin) return error!;

    const configured = {
      SMTP_HOST: !!process.env.SMTP_HOST,
      SMTP_PORT: process.env.SMTP_PORT || "587 (default)",
      SMTP_USER: !!process.env.SMTP_USER,
      SMTP_PASS: !!process.env.SMTP_PASS,
      MAIL_FROM: process.env.MAIL_FROM || `${siteConfig.email} (default)`,
      ADMIN_EMAIL: process.env.ADMIN_EMAIL || `${siteConfig.email} (default)`,
    };
    if (!configured.SMTP_HOST || !configured.SMTP_USER || !configured.SMTP_PASS) {
      return apiError(
        "Email is not configured on the server. Missing: " +
          ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].filter((k) => !configured[k as keyof typeof configured]).join(", "),
        400
      );
    }

    // Verify the connection first so the real error is returned.
    try {
      await nodemailer
        .createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true",
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        })
        .verify();
    } catch (e) {
      return apiError(`SMTP connection failed: ${e instanceof Error ? e.message : String(e)}`, 502);
    }

    let to = process.env.ADMIN_EMAIL || siteConfig.email;
    try {
      const body = (await req.json()) as { to?: string };
      if (body?.to && /^\S+@\S+\.\S+$/.test(body.to)) to = body.to;
    } catch {
      /* no body */
    }
    const sent = await sendEmail({
      to,
      subject: "Test email from javiermaldonado.ca",
      html: "<p>This is a test email. If you received it, guide delivery and lead notifications can be sent.</p>",
    });
    if (!sent.success) return apiError(`Send failed: ${sent.error}`, 502);
    return apiSuccess({ sentTo: to, config: configured });
  } catch (e) {
    return handleApiError(e);
  }
}
