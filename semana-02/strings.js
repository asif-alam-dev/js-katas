//ejercicio 1
//a)
const mismoEmail = (email1, email2) => {
  const email1Transformado = email1.toLowerCase();
  const email2Transformado = email2.toLowerCase();

  return email1Transformado === email2Transformado;
};

console.log(mismoEmail("Lucia@Gmail.com", "lucia@gmail.com")); // true
console.log(mismoEmail("Lucia@Gmail.com", "pablo@gmail.com")); // false

//b)
const frase = "me gusta programar en javascript";
const palabrasEnFrase = frase.split(" ");
console.log(palabrasEnFrase);
const cuantasPalabrasEnFrase = palabrasEnFrase.length;
console.log(cuantasPalabrasEnFrase);

//c)
const fraseConGuiones = palabrasEnFrase.join("-");
console.log(fraseConGuiones);

//ejercicio 2
//a)
const invertir = (texto) => texto.split("").reverse().join("");

console.log(invertir("cosas"));

//b)
const esPalindromo = (palabra) =>
  palabra.toLowerCase() === invertir(palabra).toLowerCase();

console.log(esPalindromo("Ana"));
console.log(esPalindromo("cosas"));
