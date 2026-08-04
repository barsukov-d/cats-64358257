import type { Cat } from "./types";

export const ALL_CATEGORIES = "all";

export function filterCats(cats: Cat[], query: string, category: string): Cat[] {
  const normalizedQuery = query.trim().toLowerCase();

  return cats.filter((cat) => {
    const matchesQuery =
      normalizedQuery === "" ||
      cat.name.toLowerCase().includes(normalizedQuery) ||
      cat.superpower.toLowerCase().includes(normalizedQuery);

    const matchesCategory = category === ALL_CATEGORIES || cat.category === category;

    return matchesQuery && matchesCategory;
  });
}

export type SortDirection = "asc" | "desc";

export function sortCatsByName(cats: Cat[], direction: SortDirection = "asc"): Cat[] {
  const factor = direction === "desc" ? -1 : 1;
  return [...cats].sort((a, b) => factor * a.name.localeCompare(b.name, "ru"));
}
