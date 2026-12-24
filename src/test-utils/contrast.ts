/** 以瀏覽器把任一色彩字串轉成 sRGB 的 [r, g, b, a] */
export function rgba(color: string): number[] {
  const canvas = document.createElement('canvas').getContext('2d')!;
  canvas.fillStyle = color.trim();
  canvas.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

/** 半透明的前景色疊在不透明的底色上 */
export function blend(top: string, bottom: string): number[] {
  const [r, g, b, a] = rgba(top);
  const under = rgba(bottom);
  return [r, g, b].map((value, index) => value * a + under[index] * (1 - a));
}

/** WCAG 對比值：前景色（色彩字串）對不透明的底色（[r, g, b]） */
export function contrast(foreground: string, background: number[]): number {
  const luminance = ([r, g, b]: number[]) => {
    const [R, G, B] = [r, g, b].map((value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  };
  const [light, dark] = [luminance(rgba(foreground)), luminance(background)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
