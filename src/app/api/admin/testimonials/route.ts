import { connectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-auth";
import { apiSuccess, handleApiError, sanitizeInput, revalidateSite } from "@/lib/api-utils";
import { testimonialSchema } from "@/lib/validations";
import Testimonial from "@/models/Testimonial";
import { FALLBACK_TESTIMONIALS } from "@/lib/testimonials-data";

export async function GET() {
  try {
    const { admin, error } = await requireAdmin();
    if (!admin) return error!;

    await connectDB();
    // First visit: load the three real testimonials so they can be edited.
    if ((await Testimonial.countDocuments()) === 0) {
      await Testimonial.insertMany(
        FALLBACK_TESTIMONIALS.map((t, i) => ({
          name: t.name,
          location: t.location,
          rating: 5,
          featured: i === 0,
          published: true,
          order: i,
          en: { quote: t.quote.en },
          es: { quote: t.quote.es },
        }))
      );
      revalidateSite();
    }
    const testimonials = await Testimonial.find().sort({ order: 1, createdAt: -1 }).lean();
    return apiSuccess(testimonials);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    const { admin, error } = await requireAdmin();
    if (!admin) return error!;

    const body = sanitizeInput(await req.json());
    const data = testimonialSchema.parse(body);

    await connectDB();
    const testimonial = await Testimonial.create(data);
    revalidateSite();
    return apiSuccess(testimonial, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
