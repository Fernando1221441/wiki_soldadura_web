document.addEventListener("DOMContentLoaded", () => {

    if (!verificarSesion()) return;

    cargarPerfil();
    cargarMisArticulos();
    cargarFavoritos();

    document
        .getElementById("btnNuevoArticulo")
        ?.addEventListener("click", () => {
            window.location.href =
                "crearArticulo.html";
        });

    document
        .getElementById("btnFavoritosRapido")
        ?.addEventListener("click", () => {
            window.location.href =
                "favoritos.html";
        });

    document
        .getElementById("btnMisArticulos")
        ?.addEventListener("click", () => {
            cargarMisArticulos();

            document
                .getElementById("listaMisArticulos")
                ?.scrollIntoView({
                    behavior: "smooth"
                });
        });

    const totalComentarios =
        document.getElementById("totalComentarios");

    if (totalComentarios) {
        totalComentarios.textContent = "-";
    }

});

async function cargarPerfil() {

    try {

        const response = await fetch(
            `${API_URL}/usuarios/perfil`,
            {
                headers: {
                    Authorization:
                        `Bearer ${getToken()}`
                }
            }
        );

        if (!response.ok)
            throw new Error();

        const usuario =
            await response.json();

        document.getElementById(
            "nombreUsuario"
        ).textContent =
            usuario.nombre;

        document.getElementById(
            "correoUsuario"
        ).textContent =
            usuario.correo;

        document.getElementById(
            "rolUsuario"
        ).textContent =
            usuario.rol;

        if (usuario.rol === "Admin") {

            const btnAdmin =
                document.getElementById("btnAdmin");

            if (btnAdmin) {

                btnAdmin.style.display =
                    "inline-block";

                btnAdmin.onclick = () => {
                    window.location.href =
                        "admin.html";
                };
            }
        }

    }
    catch {

        window.location.href =
            "login.html";

    }

}

async function cargarMisArticulos() {

    try {

        const response = await fetch(
            `${API_URL}/articulos/mis-articulos`,
            {
                headers: {
                    Authorization:
                        `Bearer ${getToken()}`
                }
            }
        );

        if (!response.ok)
            throw new Error();

        const articulos =
            await response.json();

        document.getElementById(
            "totalArticulos"
        ).textContent =
            articulos.length;

        const lista =
            document.getElementById(
                "listaMisArticulos"
            );

        lista.innerHTML = "";

        if (articulos.length === 0) {

            lista.innerHTML =
                "<p>No has publicado artículos todavía.</p>";

            return;
        }

        articulos.forEach(a => {

            lista.innerHTML += `
                <div class="articuloPerfil">

                    <h3>
                        ${a.titulo}
                    </h3>

                    <span>
                        ${obtenerEstado(a.estado)}
                    </span>

                    <div class="accionesArticuloPerfil">

                        <button onclick="verArticuloPerfil(${a.id})">
                            Ver
                        </button>

                        <button onclick="editarArticuloPerfil(${a.id})">
                            Editar
                        </button>

                    </div>

                </div>
            `;
        });

    }
    catch {

        console.log(
            "Error cargando artículos"
        );

    }

}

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

        if (!response.ok)
            throw new Error();

        const favoritos =
            await response.json();

        document.getElementById(
            "totalFavoritos"
        ).textContent =
            favoritos.length;

    }
    catch {

        console.log(
            "Error favoritos"
        );

    }

}

// Ver artículo
function verArticuloPerfil(id) {

    window.location.href =
        `detalleArticulo.html?id=${id}`;

}

// Editar artículo
function editarArticuloPerfil(id) {

    window.location.href =
        `crearArticulo.html?id=${id}`;

}

// Estado del artículo
function obtenerEstado(estado) {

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