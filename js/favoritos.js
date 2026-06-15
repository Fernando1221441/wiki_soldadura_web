document.addEventListener("DOMContentLoaded", () => {

    verificarSesion();

    cargarFavoritos();

    document
        .getElementById("btnBuscarFavorito")
        ?.addEventListener(
            "click",
            buscarFavorito
        );

});

let favoritosGlobal = [];

async function cargarFavoritos() {

    try {

        const response = await fetch(
            `${API_URL}/favoritos`,
            {
                headers: {
                    Authorization:
                        `Bearer ${getToken()}`
                }
            }
        );

        if (!response.ok) {
            throw new Error();
        }

        favoritosGlobal =
            await response.json();

        mostrarFavoritos(
            favoritosGlobal
        );

    }
    catch {

        document.getElementById(
            "contenedorFavoritos"
        ).innerHTML =
            "<p>Error al cargar favoritos</p>";

    }

}

function mostrarFavoritos(lista) {

    const contenedor =
        document.getElementById(
            "contenedorFavoritos"
        );

    contenedor.innerHTML = "";

    if (lista.length === 0) {

        contenedor.innerHTML =
            "<p>No tienes favoritos.</p>";

        return;
    }

    lista.forEach(f => {

        contenedor.innerHTML += `
            <article class="favoritoCard">

                <div class="favoritoContenido">

                    <h3 class="favoritoTitulo">
                        ${f.titulo}
                    </h3>

                    <p class="favoritoTexto">
                        ${f.contenido.substring(0,150)}...
                    </p>

                    <div class="favoritoFooter">

                        <span>
                            Categoría ${f.categoriaId}
                        </span>

                        <div class="favoritoAcciones">

                            <button
                                class="btnVerArticulo"
                                onclick="verArticulo(${f.articuloId})">

                                Ver Artículo

                            </button>

                            <button
                                class="btnEliminarFavorito"
                                onclick="eliminarFavorito(${f.favoritoId})">

                                Eliminar

                            </button>

                        </div>

                    </div>

                </div>

            </article>
        `;
    });

}

function buscarFavorito() {

    const texto =
        document.getElementById(
            "buscadorFavoritos"
        )
        .value
        .toLowerCase();

    const filtrados =
        favoritosGlobal.filter(f =>
            f.titulo
                .toLowerCase()
                .includes(texto)
        );

    mostrarFavoritos(
        filtrados
    );

}

async function eliminarFavorito(id) {

    if (!confirm(
        "¿Eliminar favorito?"
    )) return;

    try {

        const response = await fetch(
            `${API_URL}/favoritos/${id}`,
            {
                method: "DELETE",

                headers: {
                    Authorization:
                        `Bearer ${getToken()}`
                }
            }
        );

        if (!response.ok)
            throw new Error();

        cargarFavoritos();

    }
    catch {

        alert(
            "No se pudo eliminar"
        );

    }

}

function verArticulo(id) {

    window.location.href =
        `detalleArticulo.html?id=${id}`;

}