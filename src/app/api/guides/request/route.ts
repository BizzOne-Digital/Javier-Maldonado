import { z } from "zod";
import { connectDB } from "@/lib/db";
import { apiError, apiSuccess, handleApiError, sanitizeInput } from "@/lib/api-utils";
import { sendEmail, leadNotificationHtml } from "@/lib/email";
import { guideEmail } from "@/lib/forms-copy";
import { getSiteConfig } from "@/lib/site-content";
import Resource from "@/models/Resource";
import Lead from "@/models/Lead";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().min(7),
  consent: z.literal(true),
  language: z.enum(["en", "es"]).default("es"),
  resourceSlug: z.string().optional(),
  source: z.string().optional(),
});

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  try {
    const data = schema.parse(sanitizeInput(await req.json()));
    await connectDB();

    // Which guide: the one requested; else the current campaign guide; else the newest guide.
    // Older guides saved before categories existed have no category: treat them as guides.
    const filter = { published: true, category: { $ne: "market" } } as never;
    const resource =
      (data.resourceSlug ? await Resource.findOne({ ...(filter as object), slug: data.resourceSlug } as never) : null) ??
      (await Resource.findOne({ ...(filter as object), isDefaultGuide: true } as never)) ??
      (await Resource.findOne(filter).sort({ createdAt: -1 }));

    if (!resource) {
      return apiError("No guide is available yet", 404);
    }

    const site = await getSiteConfig();
    const title =
      (data.language === "es" ? resource.es?.title || resource.en?.title : resource.en?.title || resource.es?.title) ||
      resource.slug;
    const link = resource.fileUrl.startsWith("http") ? resource.fileUrl : `${site.domain}${resource.fileUrl}`;

    const mail = guideEmail(data.language, data.name, title);
    const sent = await sendEmail({
      to: data.email,
      subject: mail.subject,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#021D3B">
        <p style="line-height:1.6">${esc(mail.text)}</p>
        <p><a href="${esc(link)}" style="display:inline-block;background:#CCA759;color:#021D3B;padding:12px 20px;border-radius:6px;font-weight:700;text-decoration:none">${mail.linkLabel}</a></p>
      </div>`,
    });

    const lead = await Lead.create({
      type: "resource-download",
      name: data.name,
      email: data.email,
      phone: data.phone,
      source: data.source || "guide-form",
      language: data.language,
      metadata: {
        guide: resource.en?.title || resource.slug,
        guideSlug: resource.slug,
        consentCASL: true,
        guideEmailSent: sent.success,
      },
    });
    await Resource.findByIdAndUpdate(resource._id, { $inc: { downloadCount: 1 } });

    await sendEmail({
      to: process.env.ADMIN_EMAIL || site.email,
      subject: `Guide requested by ${data.name}: ${resource.en?.title || resource.slug}`,
      html: leadNotificationHtml({
        name: data.name,
        email: data.email,
        phone: data.phone,
        guide: resource.en?.title || resource.slug,
        language: data.language,
        guideEmailSent: sent.success ? "yes" : "NO — follow up manually",
        date: new Date().toISOString(),
      }),
    });

    return apiSuccess({ id: lead._id, emailSent: sent.success }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
