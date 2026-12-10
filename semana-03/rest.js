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

//verComentarios(3);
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

//verPosts();

const crearPost = async () => {
  try {
    const enviar = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Cosas de Alan",
        body: "Aquí aprendiendo hacer un POST",
        userId: 1,
      }),
    });

    console.log(enviar.status, enviar.ok);

    if (!enviar.ok) {
      throw new Error(`Error HTTP (${enviar.status})`);
    }

    const enviado = await enviar.json();
    console.log(enviado);
  } catch (error) {
    console.log("Error completo:", error);
    console.log("Error simple:", error.message);
  }
};

//crearPost();

const modificarPost = async (numeroPost) => {
  try {
    const enviar = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${numeroPost}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Cosas de Asif Alam",
        }),
      },
    );

    console.log(enviar.status, enviar.ok);

    if (!enviar.ok) {
      throw new Error(`Error HTTP (${enviar.status})`);
    }

    const enviado = await enviar.json();
    console.log(enviado);
  } catch (error) {
    console.log("Error completo:", error);
    console.log("Error simple:", error.message);
  }
};

modificarPost(1);

const borrarPost = async (numeroPost) => {
  try {
    const enviar = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${numeroPost}`,
      {
        method: "DELETE",
      },
    );

    console.log(enviar.status, enviar.ok);

    if (!enviar.ok) {
      throw new Error(`Error HTTP (${enviar.status})`);
    }

    const enviado = await enviar.json();
    console.log(enviado);
  } catch (error) {
    console.log("Error completo:", error);
    console.log("Error simple:", error.message);
  }
};

borrarPost(100);
