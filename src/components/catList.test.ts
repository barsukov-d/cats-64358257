import { describe, expect, it } from "vitest";
import { renderCatList } from "./catList";
import type { Cat } from "../types";

const cats: Cat[] = [
  { id: "1", name: "Мурзик Молния", superpower: "Сверхскорость", category: "Скорость", image: "x" },
  { id: "2", name: "Барсик Титан", superpower: "Суперсила", category: "Сила", image: "x" },
];

describe("renderCatList", () => {
  it("renders one card per cat", () => {
    const container = document.createElement("div");
    renderCatList(container, cats);
    expect(container.querySelectorAll(".cat-card")).toHaveLength(cats.length);
  });

  it("shows an empty-results message when there are no cats", () => {
    const container = document.createElement("div");
    renderCatList(container, []);
    expect(container.textContent).toContain("Ничего не найдено");
  });

  it("clears previous content on re-render", () => {
    const container = document.createElement("div");
    renderCatList(container, cats);
    renderCatList(container, []);
    expect(container.querySelectorAll(".cat-card")).toHaveLength(0);
    expect(container.textContent).toContain("Ничего не найдено");
  });
});
