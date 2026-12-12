export function total(items, code) {
  const sum = items.reduce((s, i) => s + i.price, 0);
  return code === 'SAVE10' ? sum * 0.9 : sum;
}
