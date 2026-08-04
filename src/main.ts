import { cats } from "./data/cats";
import { ALL_CATEGORIES, filterCats, sortCatsByName, type SortDirection } from "./filter";
import { renderCatList } from "./components/catList";
import { createSearchInput } from "./components/searchInput";
import { createFilterControl } from "./components/filterControl";
import { createSortControl } from "./components/sortControl";
import "./style.css";

function uniqueCategories(list: typeof cats): string[] {
  return Array.from(new Set(list.map((cat) => cat.category))).sort((a, b) => a.localeCompare(b, "ru"));
}

export function mountApp(root: HTMLElement): void {
  let query = "";
  let category = ALL_CATEGORIES;
  let sortDirection: SortDirection = "asc";

  root.innerHTML = `
    <header class="app__header">
      <h1>Супер Коты</h1>
      <p class="app__subtitle">Витрина котов-супергероев</p>
    </header>
    <div class="controls"></div>
    <main class="app__list"></main>
  `;

  const controls = root.querySelector<HTMLDivElement>(".controls")!;
  const listEl = root.querySelector<HTMLElement>(".app__list")!;

  function update(): void {
    renderCatList(listEl, sortCatsByName(filterCats(cats, query, category), sortDirection));
  }

  const searchInput = createSearchInput((value) => {
    query = value;
    update();
  });
  const filterControl = createFilterControl(uniqueCategories(cats), (value) => {
    category = value;
    update();
  });
  const sortControl = createSortControl((value) => {
    sortDirection = value;
    update();
  });

  controls.append(searchInput, filterControl, sortControl);
  update();
}

const appRoot = document.querySelector<HTMLDivElement>("#app");
if (appRoot) {
  mountApp(appRoot);
}
