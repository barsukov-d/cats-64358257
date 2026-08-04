import { describe, expect, it } from "vitest";
import { filterCats, sortCatsByName } from "./filter";
import type { Cat } from "./types";

const sample: Cat[] = [
  { id: "1", name: "Мурзик Молния", superpower: "Сверхскорость", category: "Скорость", image: "x" },
  { id: "2", name: "Барсик Титан", superpower: "Суперсила", category: "Сила", image: "x" },
  { id: "3", name: "Снежок Призрак", superpower: "Невидимость", category: "Невидимость", image: "x" },
];

describe("filterCats", () => {
  it("returns all cats when query is empty and category is 'all'", () => {
    expect(filterCats(sample, "", "all")).toHaveLength(3);
  });

  it("filters by name substring case-insensitively", () => {
    const result = filterCats(sample, "МУРЗ", "all");
    expect(result.map((c) => c.id)).toEqual(["1"]);
  });

  it("filters by superpower substring", () => {
    const result = filterCats(sample, "сила", "all");
    expect(result.map((c) => c.id)).toEqual(["2"]);
  });

  it("filters by category", () => {
    const result = filterCats(sample, "", "Невидимость");
    expect(result.map((c) => c.id)).toEqual(["3"]);
  });

  it("combines search and category with AND logic", () => {
    expect(filterCats(sample, "барсик", "Сила").map((c) => c.id)).toEqual(["2"]);
    expect(filterCats(sample, "барсик", "Невидимость")).toHaveLength(0);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterCats(sample, "нет такого кота", "all")).toEqual([]);
  });
});

describe("sortCatsByName", () => {
  it("sorts cats by name ascending using ru locale by default", () => {
    const result = sortCatsByName(sample);
    expect(result.map((c) => c.name)).toEqual(["Барсик Титан", "Мурзик Молния", "Снежок Призрак"]);
  });

  it("sorts cats by name ascending using ru locale when direction is 'asc'", () => {
    const result = sortCatsByName(sample, "asc");
    expect(result.map((c) => c.name)).toEqual(["Барсик Титан", "Мурзик Молния", "Снежок Призрак"]);
  });

  it("sorts cats by name descending using ru locale when direction is 'desc'", () => {
    const result = sortCatsByName(sample, "desc");
    expect(result.map((c) => c.name)).toEqual(["Снежок Призрак", "Мурзик Молния", "Барсик Титан"]);
  });

  it("does not mutate the input array", () => {
    const copy = [...sample];
    sortCatsByName(sample);
    sortCatsByName(sample, "desc");
    expect(sample).toEqual(copy);
  });

  it("does not add or remove elements, only reorders them", () => {
    const filtered = filterCats(sample, "", "all");
    const sorted = sortCatsByName(filtered, "desc");
    expect(new Set(sorted.map((c) => c.id))).toEqual(new Set(filtered.map((c) => c.id)));
    expect(sorted).toHaveLength(filtered.length);
  });
});
