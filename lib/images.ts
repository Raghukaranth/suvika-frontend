const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export function imageSrc(path?: string | null): string {
  if (!path) return "/images/NoImage.jpg";
  if (path.startsWith("http") || path.startsWith("/images/")) return path;
  return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}
