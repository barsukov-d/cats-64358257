import type { Cat } from "../types";
import { catAvatar } from "./avatar";

export const cats: Cat[] = [
  {
    id: "1",
    name: "Мурзик Молния",
    superpower: "Сверхскорость",
    category: "Скорость",
    image: catAvatar("#fde68a"),
  },
  {
    id: "2",
    name: "Барсик Титан",
    superpower: "Суперсила",
    category: "Сила",
    image: catAvatar("#fca5a5"),
  },
  {
    id: "3",
    name: "Снежок Призрак",
    superpower: "Невидимость",
    category: "Невидимость",
    image: catAvatar("#e5e7eb"),
  },
  {
    id: "4",
    name: "Рыжик Ветер",
    superpower: "Полёт",
    category: "Полёт",
    image: catAvatar("#fdba74"),
  },
  {
    id: "5",
    name: "Симка Разум",
    superpower: "Телепатия",
    category: "Телепатия",
    image: catAvatar("#c4b5fd"),
  },
  {
    id: "6",
    name: "Феликс Феникс",
    superpower: "Регенерация",
    category: "Регенерация",
    image: catAvatar("#fca5a5"),
  },
  {
    id: "7",
    name: "Соня Буря",
    superpower: "Управление молниями",
    category: "Сила",
    image: catAvatar("#93c5fd"),
  },
  {
    id: "8",
    name: "Тень Шёпот",
    superpower: "Растворение в тенях",
    category: "Невидимость",
    image: catAvatar("#9ca3af"),
  },
  {
    id: "9",
    name: "Искра Реактив",
    superpower: "Реактивный рывок",
    category: "Скорость",
    image: catAvatar("#fde047"),
  },
  {
    id: "10",
    name: "Лунный Страж",
    superpower: "Ночное зрение и левитация",
    category: "Полёт",
    image: catAvatar("#a5b4fc"),
  },
];
