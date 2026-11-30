/** Склонение существительных после числительных в русском языке. */
export function plural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

/** Часы с десятыми (например: «11,4 часа» или «12 часов»). */
export function formatHours(totalSeconds: number): string {
  const tenths = Math.round(totalSeconds / 360);
  if (tenths % 10 === 0) {
    const whole = tenths / 10;
    return `${whole} ${plural(whole, 'час', 'часа', 'часов')}`;
  }
  return `${(tenths / 10).toFixed(1).replace('.', ',')} часа`;
}
