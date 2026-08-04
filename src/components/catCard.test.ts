import { describe, expect, it } from "vitest";
import { renderCatCard } from "./catCard";
import type { Cat } from "../types";

const cat: Cat = {
  id: "1",
  name: "Мурзик Молния",
  superpower: "Сверхскорость",
  category: "Скорость",
  image: "data:image/svg+xml;utf8,test",
};

describe("renderCatCard", () => {
  it("renders the cat's image, name and superpower", () => {
    const card = renderCatCard(cat);

    expect(card.querySelector<HTMLImageElement>(".cat-card__image")?.src).toBe(cat.image);
    expect(card.querySelector(".cat-card__name")?.textContent).toBe(cat.name);
    expect(card.querySelector(".cat-card__power")?.textContent).toBe(cat.superpower);
    expect(card.querySelector(".cat-card__category")?.textContent).toBe(cat.category);
  });
});
