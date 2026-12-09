const mostrarUsuario = async (id) => {
  try {
    const respuesta = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    );
    console.log(respuesta.status, respuesta.ok);
    if (!respuesta.ok) {
      const mensaje =
        respuesta.status === 404 ? "Usuario no encontrado" : "Error HTTP";
      throw new Error(`${mensaje} (${respuesta.status})`);
    }
    const usuario = await respuesta.json();
    console.log(
      `${usuario.name} vive en ${usuario.address.city} y trabaja en ${usuario.company.name}`,
    );
  } catch (error) {
    console.log("Error:", error.message);
  }
};

mostrarUsuario(999);
//999 no existe, el servidor responde 404 y lanzamos nuestro propio error
mostrarUsuario(1);

const contarUsuarios = async () => {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await respuesta.json();
    console.log(usuarios.length); // 10
  } catch (error) {
    console.log("Error:", error.message);
  }
};

//contarUsuarios();
