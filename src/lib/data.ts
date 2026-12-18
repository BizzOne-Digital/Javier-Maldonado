import { connectDB } from "@/lib/db";
import Listing from "@/models/Listing";
import BlogPost from "@/models/BlogPost";
import Testimonial from "@/models/Testimonial";
import TeamMember from "@/models/TeamMember";
import Resource from "@/models/Resource";
import Service from "@/models/Service";
import type { Listing as ListingType } from "@/types/listing";
import { DEFAULT_SERVICE_ITEMS } from "@/lib/default-services";

export async function getPublishedListings(limit = 100) {
  try {
    await connectDB();
    const listings = await Listing.find({ published: true })
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    return JSON.parse(JSON.stringify(listings)) as ListingType[];
  } catch {
    return [] as ListingType[];
  }
}

export async function getListingBySlug(slug: string) {
  try {
    await connectDB();
    const listing = await Listing.findOne({ slug, published: true }).lean();
    if (!listing) return null;
    return JSON.parse(JSON.stringify(listing)) as ListingType;
  } catch {
    return null;
  }
}

export async function getPublishedBlogPosts(limit = 50) {
  try {
    await connectDB();
    const posts = await BlogPost.find({ published: true })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit)
      .select("-en.content -es.content")
      .lean();
    return JSON.parse(JSON.stringify(posts));
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    await connectDB();
    const post = await BlogPost.findOne({ slug, published: true }).lean();
    if (!post) return null;
    return JSON.parse(JSON.stringify(post));
  } catch {
    return null;
  }
}

export async function getPublishedTestimonials() {
  try {
    await connectDB();
    const testimonials = await Testimonial.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(testimonials));
  } catch {
    return [];
  }
}

export async function getPublishedTeam() {
  try {
    await connectDB();
    const team = await TeamMember.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(team));
  } catch {
    return [];
  }
}

export async function getPublishedResources(): Promise<ResourceListItem[]> {
  try {
    await connectDB();
    const resources = await Resource.find({ published: true })
      .select("-publicId")
      .sort({ createdAt: -1 })
      .lean();
    const list = JSON.parse(JSON.stringify(resources)) as ResourceListItem[];
    // Guides are only delivered by email after the lead form: never expose their file link.
    for (const r of list) if (r.category === "guide" || !r.category) delete r.fileUrl;
    return list;
  } catch {
    return [];
  }
}

export interface ServiceItem {
  _id: string;
  slug: string;
  icon?: string;
  image?: string;
  order: number;
  en: { title?: string; description?: string; content?: string };
  es: { title?: string; description?: string; content?: string };
}

export async function getPublishedServices() {
  try {
    await connectDB();
    // Empty table (never set up): show the default cards until they are imported in Admin.
    if ((await Service.countDocuments()) === 0) return DEFAULT_SERVICE_ITEMS;
    const services = await Service.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(services)) as ServiceItem[];
  } catch {
    return DEFAULT_SERVICE_ITEMS;
  }
}

export async function getServiceBySlug(slug: string) {
  try {
    await connectDB();
    if ((await Service.countDocuments()) === 0) {
      return DEFAULT_SERVICE_ITEMS.find((d) => d.slug === slug) ?? null;
    }
    const service = await Service.findOne({ slug, published: true }).lean();
    if (!service) return null;
    return JSON.parse(JSON.stringify(service)) as ServiceItem;
  } catch {
    return DEFAULT_SERVICE_ITEMS.find((d) => d.slug === slug) ?? null;
  }
}

/** One published resource (market update keeps its file link; guides never expose it). */
export async function getResourceBySlug(slug: string): Promise<ResourceListItem | null> {
  try {
    await connectDB();
    const r = await Resource.findOne({ slug, published: true }).select("-publicId").lean();
    if (!r) return null;
    const item = JSON.parse(JSON.stringify(r)) as ResourceListItem;
    if (item.category === "guide" || !item.category) delete item.fileUrl;
    return item;
  } catch {
    return null;
  }
}

/** Title/description of the guide the home form sends (campaign guide, else newest guide). */
export async function getCampaignGuide(): Promise<{ en: string; es: string } | null> {
  try {
    await connectDB();
    const filter = { published: true, category: { $ne: "market" } } as never;
    const r =
      (await Resource.findOne({ published: true, category: { $ne: "market" }, isDefaultGuide: true } as never).lean()) ??
      (await Resource.findOne(filter).sort({ createdAt: -1 }).lean());
    if (!r) return null;
    return {
      en: r.en?.title || r.es?.title || "",
      es: r.es?.title || r.en?.title || "",
    };
  } catch {
    return null;
  }
}

export interface ResourceListItem {
  _id: string;
  slug: string;
  fileUrl?: string;
  image?: string;
  category?: "market" | "guide";
  createdAt?: string;
  en: { title: string; description: string };
  es: { title: string; description: string };
}
