// Kata: Abbreviate a Two Word Name (8 kyu)
// https://www.codewars.com/kata/abbreviate-a-two-word-name
// Resuelto: 3-dic-2026
// Qué aprendí:
// - Hay métodos de strings (toUpperCase, split) y de arrays (join, reverse).
//   Si uso uno donde no toca, da error.
// - El orden al encadenar importa: primero toUpperCase (sobre el string)
//   y luego split (que lo convierte en array).
// - La función tiene los parámetros que usan los tests: aquí llega
//   un solo string ("Sam Harris") y lo separo yo con split.
// - Un string se lee como un array: palabra[0] es su primera letra.

function abbrevName(name) {
  const nameInArray = name.toUpperCase().split(" ");
  const firstName = nameInArray[0];
  const secondName = nameInArray[1];

  const result = `${firstName[0]}.${secondName[0]}`;

  return result;
}

//versión 2

const abbrevName2 = (name) =>
  name
    .split(" ")
    .map((cadaNombre) => cadaNombre[0])
    .join(".")
    .toUpperCase();

console.log(abbrevName2("asif alam santa"));
