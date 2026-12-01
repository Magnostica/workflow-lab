export function slugify(title: string): string {
  return title
    .normalize("NFKD") // split "é" into "e" + a combining accent mark
    .replace(/[̀-ͯ]/g, "") // drop the accent marks
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
