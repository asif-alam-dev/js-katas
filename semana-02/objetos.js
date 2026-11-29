//Ejercicio 1

const producto = {
  nombre: "Carne",
  precio: 12,
  enStock: true,
};

const clave = "enStock";

console.log(producto.nombre, producto["precio"]);
console.log(producto[clave]);
console.log(producto["clave"]);
//sale undefined ya que una clave que se llame literalmnte "clave" no existe en el objeto
console.log(producto.color);
//el color mostrará undefined ya que no existe esa key

//Ejercicio 2

const leerCampo = (objeto, campo) => objeto[campo];

console.log(leerCampo(producto, "nombre"));
console.log(leerCampo(producto, "enStock"));
console.log(leerCampo(producto, "color"));

//dentro de la función no se puede escribir objeto.campo porque estaría
//buscando literalmente una key "campo" que no existe y devolvería undefined

//console.log(leerCampo(producto, nombre));
//aquí se está buscando una variable que no existe.

//Ejercicio 3
const notas = { mates: 7, lengua: 5, ingles: 9 };


for (const clave in notas) {
  console.log(`${clave}: ${notas[clave]}`);
}

console.log(Object.keys(notas).length);


const arrayNotas = Object.values(notas);
const cuantasNotas = arrayNotas.length;

const laMedia =
  arrayNotas.reduce(
    (suma, nota) => suma + nota,
    0,
  ) / cuantasNotas;

console.log(laMedia);

//Respuesta a las preguntas:
//Daría un array vacío.
//El reduce daría 0 y cuantasNotas también daría 0
//0 entre 0 daría indefinido
//0 entre 0 en javaScript da "NaN", es lo que da en JS cuando una operación matemática 
//no tiene un resultado válido.


//Ejercicio 4

const calcularMedia = (notas) => {

  const arrayDeValores = Object.values(notas);
  const cuantosValores = arrayDeValores.length;

  if (cuantosValores === 0) {
    return 0;
  }

  const laMedia = arrayDeValores.reduce((suma, nota) => suma + nota, 0) / cuantosValores;

  return laMedia;
};



console.log(calcularMedia(notas));
console.log(calcularMedia({}));

