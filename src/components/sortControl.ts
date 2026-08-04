import type { SortDirection } from "../filter";

export function createSortControl(onChange: (direction: SortDirection) => void): HTMLSelectElement {
  const select = document.createElement("select");
  select.className = "controls__sort";
  select.setAttribute("aria-label", "Сортировка по имени");

  const ascOption = document.createElement("option");
  ascOption.value = "asc";
  ascOption.textContent = "По имени: А-Я";
  select.appendChild(ascOption);

  const descOption = document.createElement("option");
  descOption.value = "desc";
  descOption.textContent = "По имени: Я-А";
  select.appendChild(descOption);

  select.addEventListener("change", () => onChange(select.value as SortDirection));
  return select;
}
