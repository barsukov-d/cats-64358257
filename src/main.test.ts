import { describe, expect, it } from "vitest";
import { mountApp } from "./main";
import { cats } from "./data/cats";

function setup(): HTMLElement {
  const root = document.createElement("div");
  document.body.appendChild(root);
  mountApp(root);
  return root;
}

describe("app", () => {
  it("renders at least 6 cat cards initially", () => {
    const root = setup();
    expect(root.querySelectorAll(".cat-card").length).toBeGreaterThanOrEqual(6);
  });

  it("renders cats sorted by name ascending by default", () => {
    const root = setup();
    const names = Array.from(root.querySelectorAll(".cat-card__name")).map((el) => el.textContent ?? "");
    const expected = [...names].sort((a, b) => a.localeCompare(b, "ru"));
    expect(names).toEqual(expected);
  });

  it("keeps the AND-filtered result sorted by name when searching and filtering by category", () => {
    const root = setup();
    const select = root.querySelector<HTMLSelectElement>(".controls__filter")!;
    const category = cats[0].category;

    select.value = category;
    select.dispatchEvent(new Event("change"));

    const names = Array.from(root.querySelectorAll(".cat-card__name")).map((el) => el.textContent ?? "");
    const expectedIds = new Set(cats.filter((cat) => cat.category === category).map((cat) => cat.id));
    const expectedNames = cats
      .filter((cat) => expectedIds.has(cat.id))
      .map((cat) => cat.name)
      .sort((a, b) => a.localeCompare(b, "ru"));

    expect(names).toEqual(expectedNames);
  });

  it("only renders the search input, category select, and sort select in .controls", () => {
    const root = setup();
    expect(root.querySelectorAll(".controls > *").length).toBe(3);
  });

  it("filters the list in real time as the user types", () => {
    const root = setup();
    const input = root.querySelector<HTMLInputElement>(".controls__search")!;

    input.value = "нет такого кота вообще";
    input.dispatchEvent(new Event("input"));

    expect(root.textContent).toContain("Ничего не найдено");
  });

  it("narrows the list to the selected category", () => {
    const root = setup();
    const select = root.querySelector<HTMLSelectElement>(".controls__filter")!;
    const category = cats[0].category;

    select.value = category;
    select.dispatchEvent(new Event("change"));

    const cards = root.querySelectorAll(".cat-card");
    expect(cards.length).toBe(cats.filter((cat) => cat.category === category).length);
  });

  it("resetting the filter back to 'all' restores the full list", () => {
    const root = setup();
    const select = root.querySelector<HTMLSelectElement>(".controls__filter")!;

    select.value = cats[0].category;
    select.dispatchEvent(new Event("change"));
    select.value = "all";
    select.dispatchEvent(new Event("change"));

    expect(root.querySelectorAll(".cat-card").length).toBe(cats.length);
  });

  it("sorts descending by name when the sort control is switched to descending", () => {
    const root = setup();
    const sortSelect = root.querySelector<HTMLSelectElement>(".controls__sort")!;

    sortSelect.value = "desc";
    sortSelect.dispatchEvent(new Event("change"));

    const names = Array.from(root.querySelectorAll(".cat-card__name")).map((el) => el.textContent ?? "");
    const expected = [...names].sort((a, b) => b.localeCompare(a, "ru"));
    expect(names).toEqual(expected);
    expect(root.querySelectorAll(".cat-card").length).toBe(cats.length);
  });

  it("returns to ascending order when the sort control is switched back", () => {
    const root = setup();
    const sortSelect = root.querySelector<HTMLSelectElement>(".controls__sort")!;

    sortSelect.value = "desc";
    sortSelect.dispatchEvent(new Event("change"));
    sortSelect.value = "asc";
    sortSelect.dispatchEvent(new Event("change"));

    const names = Array.from(root.querySelectorAll(".cat-card__name")).map((el) => el.textContent ?? "");
    const expected = [...names].sort((a, b) => a.localeCompare(b, "ru"));
    expect(names).toEqual(expected);
  });

  it("applies the selected sort direction to the filtered (search + category) result", () => {
    const root = setup();
    const select = root.querySelector<HTMLSelectElement>(".controls__filter")!;
    const sortSelect = root.querySelector<HTMLSelectElement>(".controls__sort")!;
    const category = cats[0].category;

    select.value = category;
    select.dispatchEvent(new Event("change"));
    sortSelect.value = "desc";
    sortSelect.dispatchEvent(new Event("change"));

    const names = Array.from(root.querySelectorAll(".cat-card__name")).map((el) => el.textContent ?? "");
    const expectedNames = cats
      .filter((cat) => cat.category === category)
      .map((cat) => cat.name)
      .sort((a, b) => b.localeCompare(a, "ru"));

    expect(names).toEqual(expectedNames);
  });

  it("combines search text and category filter with AND logic", () => {
    const root = setup();
    const input = root.querySelector<HTMLInputElement>(".controls__search")!;
    const select = root.querySelector<HTMLSelectElement>(".controls__filter")!;
    const target = cats[0];
    const otherCategory = cats.find((cat) => cat.category !== target.category)!.category;

    input.value = target.name;
    input.dispatchEvent(new Event("input"));
    select.value = target.category;
    select.dispatchEvent(new Event("change"));

    let names = Array.from(root.querySelectorAll(".cat-card__name")).map((el) => el.textContent);
    expect(names).toEqual([target.name]);

    select.value = otherCategory;
    select.dispatchEvent(new Event("change"));

    expect(root.textContent).toContain("Ничего не найдено");
  });
});
