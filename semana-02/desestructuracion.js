//ejercicio 1

const persona = { nombre: "Lucía", ciudad: "Sevilla", edad: 28};

const pablo = { nombre: "Pablo", ciudad: "Bilbao", telefono: "600123123" };

const identifica = ({nombre, ciudad, telefono="desconocido"}) => `${nombre} vive en ${ciudad} y su teléfono es ${telefono}`;

console.log(identifica(persona));
console.log(identifica(pablo));


//en caso del objeto "persona" sale desconocido (el valor que pusimos por defecto)
//ya que no tiene la clave telefono y en "pablo" sí sale telefono.


//ejercicio 2

const mascota = {nombre: "Richard", edad: 19, pais: "Perú"}

const presentar = ({nombre, edad}) => `Me llamo ${nombre} y tengo ${edad} años`;

console.log(presentar(persona));
console.log(presentar(mascota));




//ejercicio 3

const podio = ["Ana", "Luis", "Marta"];

const nombres = ([primero, segundo, tercero, cuarto]) => `${primero}, ${segundo}, ${tercero} y ${cuarto}`;

//si pido un cuarto yo creo que sale undefined ya que no existe

console.log(nombres(podio));


