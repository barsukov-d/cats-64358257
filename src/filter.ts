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

export function sortCatsByName(cats: Cat[]): Cat[] {
  return [...cats].sort((a, b) => a.name.localeCompare(b.name, "ru"));
}
