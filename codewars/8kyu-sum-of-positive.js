// Kata: Sum of positive (8 kyu)
// https://www.codewars.com/kata/sum-of-positive
// Resuelto: 1-dic-2026
// Qué aprendí:
// - Usar > 0 y no >= 0: el 0 no es positivo. El código debe decir
//   exactamente lo que pide el enunciado.
// - He visto 3 formas de resolverlo (aunque hay más):
//   1. Bucle for con un if (la más común).
//   2. filter + reduce (la mía): primero filtro y luego sumo.
//   3. Solo reduce con un ternario: (sum, n) => n > 0 ? sum + n : sum
// - Ternario: condición ? valor si se cumple : valor si no.

const positiveSum = (numbers) => {
  const positiveNumbers = numbers.filter((number) => number > 0);
  const sumOfPositiveNumbers = positiveNumbers.reduce(
    (sum, number) => sum + number,
    0,
  );
  return sumOfPositiveNumbers;
};
