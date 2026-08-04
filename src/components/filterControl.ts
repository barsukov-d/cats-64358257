import { ALL_CATEGORIES } from "../filter";

export function createFilterControl(
  categories: string[],
  onChange: (value: string) => void,
): HTMLSelectElement {
  const select = document.createElement("select");
  select.className = "controls__filter";
  select.setAttribute("aria-label", "Фильтр по категории");

  const allOption = document.createElement("option");
  allOption.value = ALL_CATEGORIES;
  allOption.textContent = "Все категории";
  select.appendChild(allOption);

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  }

  select.addEventListener("change", () => onChange(select.value));
  return select;
}
