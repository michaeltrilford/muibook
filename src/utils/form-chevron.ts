// Select's CSS picker needs the same dimensions as the down-chevron icon.
const compact = { size: "xx-small", length: "1.2rem" };
const standard = { size: "x-small", length: "1.6rem" };
const large = { size: "small", length: "2.1rem" };

export function formChevron(size: string | null) {
  if (size === "x-small") return compact;
  if (size === "large") return large;
  return standard;
}
