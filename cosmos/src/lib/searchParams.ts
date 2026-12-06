export type SearchParam = string | string[] | undefined;

export function searchParam(value: SearchParam): string | undefined {
  const text = Array.isArray(value) ? value[0] : value;
  return text?.trim() || undefined;
}

export function searchHref(path: string, fields: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(fields)) {
    if (value) params.set(name, value);
  }
  return params.size ? `${path}?${params}` : path;
}
