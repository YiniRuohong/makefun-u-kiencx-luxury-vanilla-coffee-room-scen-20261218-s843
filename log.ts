const NAME_WIDTH = 6;

export function count(n: number): string {
  return `${n} character${n === 1 ? "" : "s"}`;
}

export function label(name: string, value: string | number): string {
  return `${name.padEnd(NAME_WIDTH, " ")} ${value}`;
}

export function preview(text: string, limit = 48): string {
  return text.length <= limit ? text : `${text.slice(0, limit - 3)}...`;
}