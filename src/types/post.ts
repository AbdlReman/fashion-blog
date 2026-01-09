export type Category = "USA" | "UAE" | "Fashion";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  category: Category;
  tags: string[];
  date: string; // YYYY-MM-DD format
  coverImageUrl: string;
  seoTitle: string;
  seoDescription: string;
}
