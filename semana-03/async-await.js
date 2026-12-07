const esperar = (segundos) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Han pasado ${segundos} segundos`);
    }, segundos * 1000);
  });

//esperar(5).then((resultado) => console.log(resultado));

//console.log(esperar(1));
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

//comprobarEdad(20)
//  .then((resultado) => console.log(resultado))
//  .catch((error) => console.log("Error:", error));

//comprobarEdad(15)
//  .then((resultado) => console.log(resultado))
//  .catch((error) => console.log("Error:", error));

//ejercicio 3
//a)
const rutina = async () => {
  console.log("Empiezo");
  const tiempoDeEspera2s = await esperar(2);
  console.log(tiempoDeEspera2s);
  const tiempoDeEspera1s = await esperar(1);
  console.log(tiempoDeEspera1s);
  console.log("Termino");
};

//tarda 3 segundos en salir "Termino" porque cada await espera a que acabe el anterior

rutina();

console.log("Mientras tanto, el resto del programa sigue");
//Saldrá justo después de "Empiezo"

//b)
const entrarAlBar = async (edad) => {
  try {
    const puedeEntrar = await comprobarEdad(edad);
    console.log(puedeEntrar);
  } catch (error) {
    console.log("Error:", error);
  }
};

entrarAlBar(20);
entrarAlBar(15);
