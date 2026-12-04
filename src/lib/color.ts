export function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);

  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [44, 64, 53];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function hexToRgbString(hex: string): string {
  const [r, g, b] = hexToRgbTuple(hex);
  return `${r} ${g} ${b}`;
}

export function isDarkHex(hex: string): boolean {
  const [r, g, b] = hexToRgbTuple(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

export function deriveSurfaceAndText(bgHex: string): {
  cardColor: string;
  textColor: string;
  mutedColor: string;
  surfaceColor: string;
  hairlineColor: string;
} {
  const dark = isDarkHex(bgHex);
  if (dark) {
    const [r, g, b] = hexToRgbTuple(bgHex);
    const lift = (v: number, amt: number) => Math.min(255, v + amt);
    const toHex = (r0: number, g0: number, b0: number) =>
      `#${r0.toString(16).padStart(2, "0")}${g0
        .toString(16)
        .padStart(2, "0")}${b0.toString(16).padStart(2, "0")}`;
    return {
      cardColor: toHex(lift(r, 12), lift(g, 12), lift(b, 12)),
      surfaceColor: toHex(lift(r, 20), lift(g, 20), lift(b, 20)),
      hairlineColor: "#2C302D",
      textColor: "#F3F1EC",
      mutedColor: "#9E9A92",
    };
  }
  return {
    cardColor: "#FAF9F6",
    surfaceColor: "#EAE6DF",
    hairlineColor: "#D5CFC4",
    textColor: "#141413",
    mutedColor: "#5E5B54",
  };
}
