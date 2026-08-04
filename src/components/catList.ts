import type { Cat } from "../types";
import { renderCatCard } from "./catCard";

export function renderCatList(container: HTMLElement, cats: Cat[]): void {
  container.innerHTML = "";

  if (cats.length === 0) {
    const empty = document.createElement("p");
    empty.className = "cat-list__empty";
    empty.textContent = "Ничего не найдено";
    container.appendChild(empty);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "cat-list__grid";
  for (const cat of cats) {
    grid.appendChild(renderCatCard(cat));
  }
  container.appendChild(grid);
}
