// Use the same rows on the server and after filtering, keeping newest work first.
export function workLayout(ratios: number[]) {
  if (ratios.length === 1) return [{ share: 0.5, gaps: 1 }];

  const cards: { share: number; gaps: number }[] = [];
  let row = 0;
  while (cards.length < ratios.length) {
    const start = cards.length;
    const remaining = ratios.length - start;
    // Alternate the distance between trios, bringing them forward for portraits.
    // Leave at least two cards for the next row.
    const preferThree = ratios[start] + ratios[start + 1] < 2.3 || [1, 4, 6].includes(row % 8);
    const count = remaining === 3 || (remaining >= 5 && preferThree) ? 3 : 2;
    const images = ratios.slice(start, start + count);
    const total = images.reduce((sum, ratio) => sum + ratio, 0);
    // Proportional widths give uncropped images the same height within a row.
    for (const ratio of images) {
      cards.push({ share: ratio / total, gaps: count - 1 });
    }
    row++;
  }
  return cards;
}
