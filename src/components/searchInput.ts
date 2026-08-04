export function createSearchInput(onChange: (value: string) => void): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.className = "controls__search";
  input.placeholder = "Поиск по имени или суперсиле…";
  input.setAttribute("aria-label", "Поиск котов");
  input.addEventListener("input", () => onChange(input.value));
  return input;
}
