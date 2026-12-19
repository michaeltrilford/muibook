const units = ["B", "KB", "MB", "GB"];

export function formatSize(bytes: number) {
  let unit = 0;
  while (unit < units.length - 1 && bytes >= 1000 ** (unit + 1)) unit++;
  return `${Number((bytes / 1000 ** unit).toFixed(1))} ${units[unit]}`;
}

export function sizeLimit(value: string | null) {
  const match = value
    ?.trim()
    .toUpperCase()
    .match(/^(\d+(?:\.\d+)?)\s*(B|KB|MB|GB)?$/);
  return match ? Number(match[1]) * 1000 ** units.indexOf(match[2] || "B") : 0;
}

export function matchesType(file: File, accept: string) {
  const types = accept
    .toLowerCase()
    .split(",")
    .map((type) => type.trim())
    .filter(Boolean);
  const mime = file.type.toLowerCase();
  return (
    !types.length ||
    types.some((type) => {
      if (type === "*/*") return true;
      if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
      if (type.endsWith("/*")) return mime.startsWith(type.slice(0, -1));
      return mime === type;
    })
  );
}
