import { Post, Category, Language } from "@/src/types/post";

// Valid categories
export const CATEGORIES: readonly Category[] = ["USA Fashion", "UAE Fashion", "Fashion"] as const;

// Supported languages
export const LANGUAGES: readonly Language[] = ["en", "es", "ar"] as const;

/**
 * Validates if a string is a valid category
 */
export function isValidCategory(category: string): category is Category {
  return CATEGORIES.includes(category as Category);
}

/**
 * Gets all posts sorted by newest first
 * @param lang Optional language filter. If not provided, returns all posts (defaults to "en" for backward compatibility)
 */
export async function getAllPosts(lang?: Language): Promise<Post[]> {
  const posts = await getPostsData(lang);
  return posts.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA; // Newest first
  });
}

/**
 * Gets a post by slug
 * @param slug Post slug
 * @param lang Optional language filter. If not provided, defaults to "en" for backward compatibility
 */
export async function getPostBySlug(slug: string, lang?: Language): Promise<Post | undefined> {
  const posts = await getPostsData(lang);
  return posts.find((post) => post.slug === slug);
}

/**
 * Gets all posts for a specific category
 * @param category Category name
 * @param lang Optional language filter. If not provided, defaults to "en"
 */
export async function getPostsByCategory(category: Category, lang?: Language): Promise<Post[]> {
  const posts = await getAllPosts(lang);
  return posts.filter((post) => post.category === category);
}

/**
 * Gets all unique slugs for static generation
 * @param lang Optional language filter. If not provided, defaults to "en"
 */
export async function getAllSlugs(lang?: Language): Promise<string[]> {
  const posts = await getPostsData(lang);
  return posts.map((post) => post.slug);
}

/**
 * Gets a post by slug in any language (for finding alternate language versions)
 * @param slug Post slug
 */
export async function getPostBySlugAnyLanguage(slug: string): Promise<Post | undefined> {
  // Try all languages
  for (const lang of LANGUAGES) {
    const posts = await getPostsData(lang);
    const post = posts.find((post) => post.slug === slug);
    if (post) return post;
  }
  return undefined;
}

/**
 * Gets all posts with the same base slug across all languages (for hreflang)
 * @param slug Post slug
 */
export async function getPostAlternates(slug: string): Promise<Partial<Record<Language, Post>>> {
  const alternates: Partial<Record<Language, Post>> = {};
  for (const lang of LANGUAGES) {
    const posts = await getPostsData(lang);
    const post = posts.find((post) => post.slug === slug);
    if (post) {
      alternates[lang] = post;
    }
  }
  return alternates;
}

/**
 * Gets all unique categories for static generation
 */
export function getAllCategories(): Category[] {
  return [...CATEGORIES];
}

/**
 * Safely parses and validates posts JSON data
 * @param lang Optional language. If not provided, defaults to "en"
 */
async function getPostsData(lang: Language = "en"): Promise<Post[]> {
  try {
    // Determine which JSON file to load based on language
    let postsModule;
    if (lang === "es") {
      postsModule = await import("@/src/data/posts.es.json");
    } else if (lang === "ar") {
      postsModule = await import("@/src/data/posts.ar.json");
    } else {
      // Default to English
      postsModule = await import("@/src/data/posts.json");
    }
    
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
        lang: lang, // Set the language from the file
      } as Post;
    });
  } catch (error) {
    console.error(`Error loading posts data for language ${lang}:`, error);
    // If language-specific file doesn't exist, return empty array
    if (lang !== "en") {
      return [];
    }
    throw error;
  }
}
