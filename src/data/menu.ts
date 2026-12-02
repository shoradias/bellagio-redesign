// Меню берётся прямо из docs/menu.md — один источник правды.
// Поменяли цену в menu.md → после сборки она поменяется на сайте.
import raw from '../../docs/menu.md?raw';

export type Dish = { name: string; price: string };
export type Section = { id: string; title: string; note?: string; dishes: Dish[] };

const ids: Record<string, string> = {
  'Холодные закуски': 'cold', 'Салаты': 'salads', 'Горячие закуски': 'hot',
  'Супы': 'soups', 'Рыбные блюда': 'fish', 'Мясные блюда': 'meat', 'Птица': 'poultry',
  'Паста': 'pasta', 'Шашлыки': 'grill', 'Восточные блюда': 'oriental',
  'Гарниры': 'sides', 'Пицца и выпечка': 'pizza', 'Десерты': 'desserts',
};

export const menu: Section[] = [];
let current: Section | null = null;
for (const line of raw.split('\n')) {
  const h = line.match(/^## (.+)$/);
  if (h) {
    const title = h[1].trim();
    current = ids[title] ? { id: ids[title], title, dishes: [] } : null;
    if (current) menu.push(current);
    continue;
  }
  if (!current) continue;
  const note = line.match(/^Подпись в меню: «(.+)»\.?$/);
  if (note) current.note = note[1];
  const row = line.match(/^\|\s*(.+?)\s*\|\s*([\d\s]+)\s*\|$/);
  if (row) current.dishes.push({ name: row[1], price: row[2].trim().replace(/\s/g, ' ') + ' ₸' });
}
