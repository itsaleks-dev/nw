export const conditionMenu = [
  {
    label: "Шкіра голови",
    rootSlug: "scalp",
    items: [
      { slug: "oily-scalp", name: "Жирна" },
      { slug: "dry-scalp", name: "Суха" },
      { slug: "sensitive-scalp", name: "Чутлива" },
      { slug: "dandruff", name: "Лупа" },
      { slug: "itching", name: "Свербіж" },
      { slug: "redness", name: "Почервоніння" },
      { slug: "dermatitis-psoriasis-light", name: "Дерматит / псоріаз" },
      { slug: "excessive-hair-loss", name: "Надмірне випадіння" },
    ],
  },
  {
    label: "Структура волосся",
    rootSlug: "hair-structure",
    items: [
      { slug: "porosity", name: "Пористість" },
      { slug: "dryness", name: "Сухість" },
      { slug: "wavy", name: "Хвилясте" },
      { slug: "straight", name: "Рівне" },
      { slug: "breakage", name: "Ламкість" },
      { slug: "split-ends", name: "Посічені кінчики" },
      { slug: "no-shine", name: "Без блиску" },
      { slug: "frizz", name: "Фриз" },
    ],
  },
  {
    label: "Після процедур",
    rootSlug: "after-procedures",
    items: [
      { slug: "after-color", name: "Після фарбування" },
      { slug: "after-blond", name: "Після блонду" },
      { slug: "after-keratin", name: "Після кератину" },
      { slug: "after-trichology", name: "Після тріхології" },
    ],
  },
] as const;
