//ejercicio 1
//a)
//console.log("Preparo el café");
//setTimeout(() => console.log("El pan está tostado"), 2000);
//setTimeout(() => console.log("El huevo está hecho"), 1000);
//console.log("Pongo la mesa");
//primero saldrá el de café, luego el de la mesa, luego el de huevo y por último tostado
//primero se ejecuta en orden los que no tienen setTimeout y después los que sí tienen
//el de huevo sale en 3º ya que tiene 1s de espera frente al de tostado que son 2 segundos
//así que el último es el de tostado.

//b)
const avisar = (mensaje, segundos) =>
  setTimeout(() => console.log(mensaje), segundos * 1000);

avisar("Han pasado 3 segundos", 3);
avisar("Ha pasado 1 segundo", 1);
avisar("Han pasado 2 segundos", 2);
console.log("Vamos a ver 3 segundos pasar...");
