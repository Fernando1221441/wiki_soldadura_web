document.addEventListener("DOMContentLoaded", () => {

    const contenedor =
        document.getElementById("articulosContainer");

    const mensaje =
        document.getElementById("mensajeArticulos");

    const buscador =
        document.getElementById("buscador");

    let articulosGlobal = [];

    cargarArticulos();

    async function cargarArticulos() {

        try {

            const response =
                await fetch(`${API_URL}/articulos`);

            const articulos =
                await response.json();

            articulosGlobal = articulos;

            renderizarArticulos(articulos);

        }
        catch {

            mensaje.textContent =
                "Error cargando artículos";

        }

    }

    function renderizarArticulos(lista) {

        contenedor.innerHTML = "";

        if (lista.length === 0) {

            contenedor.innerHTML =
                "<p>No hay artículos disponibles.</p>";

            return;
        }

        lista.forEach(a => {

            contenedor.innerHTML += `
                <article class="articuloCard">

                    <div class="articuloContenido">

                        <h3 class="articuloTitulo">
                            ${a.titulo}
                        </h3>

                        <p class="articuloTexto">
                            ${a.contenido.substring(0,150)}...
                        </p>

                        <div class="articuloFooter">

                            <span>
                                Categoría ${a.categoriaId}
                            </span>

                            <button
                                class="btnLeer"
                                onclick="verArticulo(${a.id})">

                                Ver Artículo

                            </button>

                        </div>

                    </div>

                </article>
            `;

        });

    }

    window.verArticulo = function(id) {

        location.href =
            `detalleArticulo.html?id=${id}`;

    };

    document
        .getElementById("btnBuscar")
        ?.addEventListener("click", () => {

            const texto =
                buscador.value.toLowerCase();

            const resultado =
                articulosGlobal.filter(a =>
                    a.titulo.toLowerCase().includes(texto)
                );

            renderizarArticulos(resultado);

        });

    document
        .querySelectorAll(".filtroCategoria")
        .forEach(btn => {

            btn.addEventListener("click", async () => {

                if (btn.id === "catTodos") {

                    renderizarArticulos(
                        articulosGlobal
                    );

                    return;
                }

                let categoria = 1;

                if (btn.id === "catMIG") categoria = 2;
                if (btn.id === "catTIG") categoria = 3;
                if (btn.id === "catSeguridad") categoria = 4;

                const response =
                    await fetch(
                        `${API_URL}/articulos/categoria/${categoria}`
                    );

                const data =
                    await response.json();

                renderizarArticulos(data);

            });

        });

});