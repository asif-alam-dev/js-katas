const pedirPizza = (hayMasa) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (hayMasa) {
        resolve("🍕 Pizza lista");
      } else {
        reject("No queda masa");
      }
    }, 2000);
  });

pedirPizza(true)
  .then((pizza) => console.log(pizza))
  .catch((error) => console.log("Error:", error));

//ejercicio 2
//a)

const esperar = (segundos) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Han pasado ${segundos} segundos`);
    }, segundos * 1000);
  });

esperar(5).then((resultado) => console.log(resultado));

console.log(esperar(1));
//Sale "Promise { <pending> }": un objeto que dice que la promesa aún está pendiente.
//esperar(1) devuelve una promesa al instante (no el string). El string llega
//dentro de la promesa pasado 1 segundo, pero el console.log se ejecuta en el
//segundo 0, cuando todavía está pendiente.
//El que muestra el string de verdad es el .then, no la función.

//b)
const comprobarEdad = (edad) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (edad >= 18) {
        resolve("Puedes entrar");
      } else {
        reject("Eres menor de edad");
      }
    }, 1000);
  });

comprobarEdad(20)
  .then((resultado) => console.log(resultado))
  .catch((error) => console.log("Error:", error));

comprobarEdad(15)
  .then((resultado) => console.log(resultado))
  .catch((error) => console.log("Error:", error));
