export function esPalindromo(texto: string): boolean {
  const normalizado = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

  const reverso = normalizado.split("").reverse().join("");
  return normalizado === reverso;
}
