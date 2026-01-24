import { Category, Language } from "@/src/types/post";

export const CATEGORY_LABELS: Record<Language, Record<Category, string>> = {
  en: {
    "USA Fashion": "USA Fashion",
    "UAE Fashion": "UAE Fashion",
    Fashion: "Fashion",
  },
  es: {
    "USA Fashion": "Moda USA",
    "UAE Fashion": "Moda UAE",
    Fashion: "Moda",
  },
  ar: {
    "USA Fashion": "موضة الولايات المتحدة",
    "UAE Fashion": "موضة الإمارات",
    Fashion: "موضة",
  },
};

export function getCategoryLabel(category: Category, lang: Language): string {
  return CATEGORY_LABELS[lang]?.[category] ?? category;
}
