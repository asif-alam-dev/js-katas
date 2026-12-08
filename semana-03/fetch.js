//ejercicio 4
//a)
const texto = '{"nombre":"Ana","edad":28}';
const queTipo = typeof texto;
console.log(queTipo);
//Da string

const persona = JSON.parse(texto);
console.log(persona.nombre);

const personaEnTexto = JSON.stringify(persona);
console.log(typeof personaEnTexto);

//b)
const mostrarUsuario = async (id) => {
  try {
    const respuesta = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    );
    const usuario = await respuesta.json();
    console.log(
      `${usuario.name} vive en ${usuario.address.city} y trabaja en ${usuario.company.name}`,
    );
  } catch (error) {
    console.log("Error:", error.message);
  }
};

mostrarUsuario(1);
mostrarUsuario(2);
