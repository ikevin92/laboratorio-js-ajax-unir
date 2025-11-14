export function getMayor(a: number, b: number): "a" | "b" | "igual" {
  if (a > b) return "a";
  if (b > a) return "b";
  return "igual";
}
