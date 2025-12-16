export const needsMenu = [
  {
    label: "Базові потреби",
    items: [
      { slug: "hydration", name: "Зволоження" },
      { slug: "nutrition", name: "Живлення" },
      { slug: "repair", name: "Відновлення" },
      { slug: "shine", name: "Блиск" },
      { slug: "smoothness", name: "Гладкість" },
    ],
  },
  {
    label: "Стайлінг та ефект",
    items: [
      { slug: "volume", name: "Об’єм" },
      { slug: "anti-frizz", name: "Антифриз / гладкість" },
      { slug: "defined-curls", name: "Чіткі кучері" },
      { slug: "easy-detangling", name: "Легке розчісування" },
    ],
  },
  {
    label: "Довгострокові цілі",
    items: [
      { slug: "growth", name: "Стимуляція росту" },
      { slug: "color-protection", name: "Збереження кольору" },
      { slug: "max-health", name: "Максимальна здоровість волосся" },
      { slug: "extensions-care", name: "Догляд за нарощуванням" },
    ],
  },
] as const;
