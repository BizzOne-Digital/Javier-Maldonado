import { connectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-auth";
import { apiSuccess, handleApiError, revalidateSite } from "@/lib/api-utils";
import { DEFAULT_SERVICES } from "@/lib/default-services";
import Service from "@/models/Service";

/** Copies the default service cards into the database (only slugs that do not exist yet). */
export async function POST() {
  try {
    const { admin, error } = await requireAdmin();
    if (!admin) return error!;
    await connectDB();
    let created = 0;
    for (const s of DEFAULT_SERVICES) {
      if (await Service.findOne({ slug: s.slug })) continue;
      await Service.create({ ...s, published: true });
      created++;
    }
    revalidateSite();
    return apiSuccess({ created });
  } catch (e) {
    return handleApiError(e);
  }
}
