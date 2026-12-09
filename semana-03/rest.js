const verComentarios = async (postNumero) => {
  try {
    const respuesta = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postNumero}/comments`,
    );
    console.log(respuesta.status, respuesta.ok);
    if (!respuesta.ok) {
      const mensaje =
        respuesta.status === 404 ? "Recurso no encontrado" : "Error HTTP";
      throw new Error(`${mensaje} (${respuesta.status})`);
    }

    const comentarios = await respuesta.json();
    console.log(comentarios);
    console.log(comentarios.length);
  } catch (error) {
    console.log("Error:", error.message);
  }
};

verComentarios(3);
// dirá que url no existe o no válido.

const verPosts = async () => {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
    console.log(respuesta.status, respuesta.ok);
    if (!respuesta.ok) {
      const mensaje =
        respuesta.status === 404 ? "Recurso no encontrado" : "Error HTTP";
      throw new Error(`${mensaje} (${respuesta.status})`);
    }

    const posts = await respuesta.json();
    console.log("Todos los posts:", posts);
    console.log("cantidad de posts:", posts.length);
  } catch (error) {
    console.log("Error completo:", error);
    console.log("Error simple:", error.message);
  }
};

verPosts();
