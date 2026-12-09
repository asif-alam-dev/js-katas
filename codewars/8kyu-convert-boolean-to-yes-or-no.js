// Kata: Convert boolean values to strings 'Yes' or 'No' (8 kyu)
// https://www.codewars.com/kata/53369039d7ab3ac506000467
// Resuelto: 9-dic-2026
// Qué aprendí:
// - Si una variable ya es true o false, el ternario puede preguntar
//   directamente por ella: "bool ?" en vez de "bool === true ?".
// - La solución más votada de la comunidad es la misma idea,
//   pero con function y return.

const boolToWord = (bool) => (bool ? "Yes" : "No");
