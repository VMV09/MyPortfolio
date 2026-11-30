export const withAlpha = (color, opacity) =>
  `color-mix(in srgb, ${color} ${Math.round(opacity * 100)}%, transparent)`;
