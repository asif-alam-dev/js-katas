//ejercicio 1
const original = ["pan", "leche"];
//const copia = original;
const copiaConSpread = [...original];
//copia.push("huevos");
copiaConSpread.push("huevos");

//console.log(copia);    // ["pan", "leche", "huevos"]
console.log(copiaConSpread); // se diferencia del original
console.log(original);//con "=" el original también cambiaba, porque era la misma caja
//con "...", no cambia, porque es una caja nueva.

//ejercicio 2
const frutas = ["manzana", "pera"];
const verduras = ["lechuga", "tomate"];

const compra = [...frutas, ...verduras];
console.log(compra);

const compraConPan = [...compra, "pan"];
console.log(compraConPan);
console.log(compra);

//ejercicio 3
const usuario = { nombre: "Lucía", ciudad: "Sevilla", edad: 28 };
console.log(usuario);

const alReves = {edad: 29, ...usuario};
console.log(alReves); //el 29 se puso primero y luego "...usuario" trae
//su edad 28 y lo pisa, el que va después gana

const cumpleaños = {...usuario, edad: 29};
console.log(cumpleaños);
console.log(usuario);

