import type { Cat } from "../types";

export function renderCatCard(cat: Cat): HTMLElement {
  const card = document.createElement("article");
  card.className = "cat-card";

  const image = document.createElement("img");
  image.className = "cat-card__image";
  image.src = cat.image;
  image.alt = cat.name;
  image.width = 120;
  image.height = 120;

  const name = document.createElement("h3");
  name.className = "cat-card__name";
  name.textContent = cat.name;

  const power = document.createElement("p");
  power.className = "cat-card__power";
  power.textContent = cat.superpower;

  const category = document.createElement("span");
  category.className = "cat-card__category";
  category.textContent = cat.category;

  card.append(image, name, power, category);
  return card;
}
