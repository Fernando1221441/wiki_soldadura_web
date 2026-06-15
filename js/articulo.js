document.addEventListener("DOMContentLoaded", () => {

    cargarArticulo();
    cargarComentarios();

    const btnFavorito =
        document.getElementById("btnFavorito");

    if (btnFavorito) {
        btnFavorito.addEventListener(
            "click",
            agregarFavorito
        );
    }

    const btnComentar =
        document.getElementById("btnComentar");

    if (btnComentar) {
        btnComentar.addEventListener(
            "click",
            publicarComentario
        );
    }

    const btnEditar =
        document.getElementById("btnEditar");

    if (btnEditar) {
        btnEditar.addEventListener(
            "click",
            editarArticulo
        );
    }

    const btnEliminar =
        document.getElementById("btnEliminar");

    if (btnEliminar) {
        btnEliminar.addEventListener(
            "click",
            eliminarArticulo
        );
    }

});

function obtenerIdArticulo() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    return params.get("id");

}

async function cargarArticulo() {

    const id =
        obtenerIdArticulo();

    if (!id) {
        document.getElementById("tituloArticulo").textContent =
            "Artículo no encontrado";
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/articulos/${id}`
        );

        if (!response.ok) {
            throw new Error();
        }

        const articulo =
            await response.json();

        document.getElementById(
            "tituloArticulo"
        ).textContent =
            articulo.titulo;

        document.getElementById(
            "contenidoArticulo"
        ).textContent =
            articulo.contenido;

        document.getElementById(
            "estadoArticulo"
        ).textContent =
            obtenerTextoEstado(
                articulo.estado
            );

        document.getElementById(
            "articuloId"
        ).value =
            articulo.id;

        verificarPermisos(
            articulo.usuarioId
        );

    }
    catch {

        document.getElementById(
            "tituloArticulo"
        ).textContent =
            "Error al cargar artículo";

    }

}

function obtenerTextoEstado(estado) {

    switch (estado) {

        case 0:
            return "Pendiente";

        case 1:
            return "Aprobado";

        case 2:
            return "Rechazado";

        default:
            return estado;
    }

}

function verificarPermisos(usuarioIdArticulo) {

    const miId =
        localStorage.getItem("usuarioId");

    const rol =
        localStorage.getItem("rol");

    const btnEditar =
        document.getElementById("btnEditar");

    const btnEliminar =
        document.getElementById("btnEliminar");

    const esAutor =
        Number(miId) === Number(usuarioIdArticulo);

    const esAdmin =
        rol === "Admin";

    console.log("Usuario dueño del artículo:", usuarioIdArticulo);
    console.log("Mi usuarioId:", miId);
    console.log("Rol:", rol);
    console.log("Es autor:", esAutor);
    console.log("Es admin:", esAdmin);

    if (esAutor || esAdmin) {

        if (btnEditar) {
            btnEditar.style.display = "inline-block";
        }

        if (btnEliminar) {
            btnEliminar.style.display = "inline-block";
        }

    }

}

async function cargarComentarios() {

    const id =
        obtenerIdArticulo();

    if (!id) return;

    try {

        const response =
            await fetch(
                `${API_URL}/comentarios/articulo/${id}`
            );

        if (!response.ok) {
            throw new Error();
        }

        const comentarios =
            await response.json();

        const lista =
            document.getElementById(
                "listaComentarios"
            );

        lista.innerHTML = "";

        if (comentarios.length === 0) {
            lista.innerHTML =
                "<p>No hay comentarios todavía.</p>";
            return;
        }

        comentarios.forEach(c => {

            const etiquetaAdmin = c.esAdmin
                ? `<span class="badgeAdmin">Admin</span>`
                : "";

            lista.innerHTML += `
                <div class="comentario">

                    <div class="comentarioHeader">

                        <strong>
                            ${c.nombreUsuario}
                        </strong>

                        ${etiquetaAdmin}

                    </div>

                    <p>
                        ${c.contenido}
                    </p>

                </div>
            `;
        });
    }
    catch {

        console.log(
            "Error comentarios"
        );

    }

}

async function publicarComentario() {

    const token =
        getToken();

    if (!token) {

        alert(
            "Debe iniciar sesión"
        );

        return;
    }

    const contenido =
        document.getElementById(
            "contenidoComentario"
        ).value.trim();

    if (!contenido) return;

    const articuloId =
        obtenerIdArticulo();

    try {

        const response =
            await fetch(
                `${API_URL}/comentarios`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        contenido,
                        articuloId: Number(articuloId)
                    })
                }
            );

        if (!response.ok)
            throw new Error();

        document.getElementById(
            "contenidoComentario"
        ).value = "";

        cargarComentarios();

    }
    catch {

        document.getElementById(
            "mensajeComentario"
        ).textContent =
            "No se pudo publicar";

    }

}

async function agregarFavorito() {

    const token =
        getToken();

    if (!token) {

        alert(
            "Debe iniciar sesión"
        );

        return;
    }

    const articuloId =
        obtenerIdArticulo();

    try {

        const response =
            await fetch(
                `${API_URL}/favoritos`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        articuloId: Number(articuloId)
                    })
                }
            );

        const estado =
            document.getElementById(
                "estadoFavorito"
            );

        if (response.ok) {

            estado.textContent =
                "Guardado en favoritos";

        }
        else {

            estado.textContent =
                "Ya estaba guardado";

        }

    }
    catch {

        console.log(
            "Error favorito"
        );

    }

}

function editarArticulo() {

    const id =
        obtenerIdArticulo();

    window.location.href =
        `crearArticulo.html?id=${id}`;

}

async function eliminarArticulo() {

    if (
        !confirm(
            "¿Eliminar artículo?"
        )
    ) {
        return;
    }

    const token =
        getToken();

    if (!token) {

        alert(
            "Debes iniciar sesión"
        );

        return;
    }

    const id =
        obtenerIdArticulo();

    try {

        const response =
            await fetch(
                `${API_URL}/articulos/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );

        if (!response.ok)
            throw new Error();

        alert(
            "Artículo eliminado"
        );

        window.location.href =
            "articulos.html";

    }
    catch {

        alert(
            "No se pudo eliminar"
        );

    }

}