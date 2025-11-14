export const VOCALES = ["a", "e", "i", "o", "u"] as const;

export function getDistinctVowels(frase: string): string[] {
  const normalizada = frase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const vocalesEncontradas = new Set<string>();

  for (const char of normalizada) {
    if (VOCALES.includes(char as unknown as (typeof VOCALES)[number])) {
      vocalesEncontradas.add(char);
    }
  }

  return Array.from(vocalesEncontradas).sort();
}

export function countVowels(frase: string): Record<string, number> {
  const normalizada = frase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const conteo: Record<string, number> = {
    a: 0,
    e: 0,
    i: 0,
    o: 0,
    u: 0,
  };

  for (const char of normalizada) {
    if (char in conteo) {
      conteo[char]++;
    }
  }

  return conteo;
}
