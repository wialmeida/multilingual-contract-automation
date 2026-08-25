import path from "path";
import { brands } from "./contracts";
import type { BrandId, LanguageId } from "./contracts";

export function getTemplatePath(brand: BrandId, language: LanguageId): string {
  const relativePath = brands[brand].templates[language];
  return path.join(process.cwd(), relativePath);
}
