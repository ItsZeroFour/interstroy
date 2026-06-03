/** Строит оптимизированный URL стокового изображения Unsplash. */
export const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
