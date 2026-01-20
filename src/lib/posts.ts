import { Post, Category } from "@/src/types/post";

// Valid categories
export const CATEGORIES: readonly Category[] = ["USA Fashion", "UAE Fashion", "Fashion"] as const;

/**
 * Validates if a string is a valid category
 */
export function isValidCategory(category: string): category is Category {
  return CATEGORIES.includes(category as Category);
}

/**
 * Gets all posts sorted by newest first
 */
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getPostsData();
  return posts.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA; // Newest first
  });
}

/**
 * Gets a post by slug
 */
export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await getPostsData();
  return posts.find((post) => post.slug === slug);
}

/**
 * Gets all posts for a specific category
 */
export async function getPostsByCategory(category: Category): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.category === category);
}

/**
 * Gets all unique slugs for static generation
 */
export async function getAllSlugs(): Promise<string[]> {
  const posts = await getPostsData();
  return posts.map((post) => post.slug);
}

/**
 * Gets all unique categories for static generation
 */
export function getAllCategories(): Category[] {
  return [...CATEGORIES];
}

/**
 * Safely parses and validates posts JSON data
 */
async function getPostsData(): Promise<Post[]> {
  try {
    const postsModule = await import("@/src/data/posts.json");
    const posts = (postsModule.default || postsModule) as unknown;

    if (!Array.isArray(posts)) {
      throw new Error("Posts data must be an array");
    }

    // Validate each post structure
    return posts.map((post: unknown) => {
      if (typeof post !== "object" || post === null) {
        throw new Error("Post must be an object");
      }

      const p = post as Record<string, unknown>;

      // Validate required fields
      if (typeof p.slug !== "string" || !p.slug) {
        throw new Error("Post slug is required and must be a string");
      }
      if (typeof p.title !== "string" || !p.title) {
        throw new Error("Post title is required and must be a string");
      }
      if (typeof p.excerpt !== "string" || !p.excerpt) {
        throw new Error("Post excerpt is required and must be a string");
      }
      if (typeof p.contentHtml !== "string" || !p.contentHtml) {
        throw new Error("Post contentHtml is required and must be a string");
      }
      if (!isValidCategory(p.category as string)) {
        throw new Error(`Post category must be one of: ${CATEGORIES.join(", ")}`);
      }
      if (!Array.isArray(p.tags) || !p.tags.every((tag) => typeof tag === "string")) {
        throw new Error("Post tags must be an array of strings");
      }
      if (typeof p.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(p.date)) {
        throw new Error("Post date must be in YYYY-MM-DD format");
      }
      if (typeof p.coverImageUrl !== "string" || !p.coverImageUrl) {
        throw new Error("Post coverImageUrl is required and must be a string");
      }
      if (typeof p.seoTitle !== "string" || !p.seoTitle) {
        throw new Error("Post seoTitle is required and must be a string");
      }
      if (typeof p.seoDescription !== "string" || !p.seoDescription) {
        throw new Error("Post seoDescription is required and must be a string");
      }

      return {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        contentHtml: p.contentHtml,
        category: p.category as Category,
        tags: p.tags as string[],
        date: p.date,
        coverImageUrl: p.coverImageUrl,
        seoTitle: p.seoTitle,
        seoDescription: p.seoDescription,
      } as Post;
    });
  } catch (error) {
    console.error("Error loading posts data:", error);
    throw error;
  }
}
