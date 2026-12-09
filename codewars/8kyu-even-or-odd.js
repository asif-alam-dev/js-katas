// Kata: Even or Odd (8 kyu)
// https://www.codewars.com/kata/53da3dbb4a5168369a0000fe
// Resuelto: 9-dic-2026
// Qué aprendí:
// - % da el resto de una división (lo que sobra al repartir).
//   Si number % 2 es 0, el número es par. No confundir con /, que divide.
// - No se puede declarar dos veces la misma función con const:
//   da SyntaxError ("has already been declared").
// - Mejor preguntar "=== 0" que "=== 1": así también funciona
//   con números negativos.
// - Las plantillas de Codewars usan function porque son katas antiguos;
//   la función flecha con ternario hace lo mismo en una línea.

const evenOrOdd = (number) => (number % 2 === 0 ? "Even" : "Odd");
