document.addEventListener("DOMContentLoaded", () => {

    if (!validarAdmin()) return;

    cargarEstadisticas();
    cargarUsuarios();
    cargarPendientes();

    document
        .getElementById("btnGestionUsuarios")
        ?.addEventListener("click", () => {
            irASeccion("usuariosSection");
        });

    document
        .getElementById("btnGestionArticulos")
        ?.addEventListener("click", () => {
            irASeccion("articulosPendientesSection");
        });

    document
        .getElementById("btnGestionCategorias")
        ?.addEventListener("click", () => {
            alert("La gestión de categorías todavía no tiene pantalla.");
        });

    document
        .getElementById("btnReportes")
        ?.addEventListener("click", () => {
            irASeccion("dashboardAdmin");
        });

    document
        .getElementById("buscarUsuario")
        ?.addEventListener("input", buscarUsuario);

});

// Validar acceso admin
function validarAdmin() {

    const token =
        localStorage.getItem("token");

    const rol =
        localStorage.getItem("rol");

    if (!token || rol !== "Admin") {

        document.getElementById(
            "contenedorAdmin"
        ).style.display =
            "none";

        document.getElementById(
            "accesoDenegado"
        ).style.display =
            "block";

        return false;
    }

    return true;
}

// Ir a una sección del panel
function irASeccion(id) {

    document
        .getElementById(id)
        ?.scrollIntoView({
            behavior: "smooth"
        });

}

// Cargar estadísticas
async function cargarEstadisticas() {

    try {

        const response =
            await fetch(
                `${API_URL}/admin/estadisticas`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${getToken()}`
                    }
                }
            );

        if (!response.ok)
            throw new Error();

        const data =
            await response.json();

        document.getElementById(
            "totalUsuarios"
        ).textContent =
            data.totalUsuarios;

        document.getElementById(
            "totalArticulos"
        ).textContent =
            data.totalArticulos;

        document.getElementById(
            "totalComentarios"
        ).textContent =
            data.totalComentarios;

        document.getElementById(
            "totalPendientes"
        ).textContent =
            data.articulosPendientes;

    }
    catch {

        console.log(
            "Error estadísticas"
        );

    }

}

let usuariosGlobal = [];

// Cargar usuarios
async function cargarUsuarios() {

    try {

        const response =
            await fetch(
                `${API_URL}/usuarios`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${getToken()}`
                    }
                }
            );

        if (!response.ok)
            throw new Error();

        const usuarios =
            await response.json();

        usuariosGlobal = usuarios;

        mostrarUsuarios(usuarios);

    }
    catch {

        console.log(
            "Error usuarios"
        );

    }

}

// Mostrar usuarios en tabla
function mostrarUsuarios(usuarios) {

    const body =
        document.getElementById("usuariosBody");

    const miId =
        Number(localStorage.getItem("usuarioId"));

    body.innerHTML = "";

    if (usuarios.length === 0) {

        body.innerHTML = `
            <tr>
                <td colspan="5">
                    No se encontraron usuarios.
                </td>
            </tr>
        `;

        return;
    }

    usuarios.forEach(u => {

        const esMiCuenta =
            Number(u.id) === miId;

        const botonRol =
            u.rol === "Admin"
                ? `
                    <button
                        class="btnTabla btnUsuario"
                        onclick="hacerUsuario(${u.id})"
                        ${esMiCuenta ? "disabled" : ""}>
                        Hacer Usuario
                    </button>
                `
                : `
                    <button
                        class="btnTabla btnAdminRol"
                        onclick="hacerAdmin(${u.id})">
                        Hacer Admin
                    </button>
                `;

        body.innerHTML += `
            <tr>

                <td>${u.id}</td>

                <td>${u.nombre}</td>

                <td>${u.correo}</td>

                <td>
                    <span class="${u.rol === "Admin" ? "rolAdmin" : "rolUsuario"}">
                        ${u.rol}
                    </span>
                </td>

                <td class="accionesUsuario">
                    <button
                        class="btnTabla btnVerUsuario"
                        onclick="verUsuario(${u.id})">
                        Ver
                    </button>

                    ${botonRol}
                </td>

            </tr>
        `;
    });

}
// Buscar usuario
function buscarUsuario() {

    const texto =
        document
            .getElementById("buscarUsuario")
            .value
            .toLowerCase();

    const filtrados =
        usuariosGlobal.filter(u =>
            u.nombre.toLowerCase().includes(texto) ||
            u.correo.toLowerCase().includes(texto) ||
            u.rol.toLowerCase().includes(texto)
        );

    mostrarUsuarios(filtrados);

}

// Ver datos del usuario
function verUsuario(id) {

    const usuario =
        usuariosGlobal.find(u =>
            Number(u.id) === Number(id)
        );

    if (!usuario) return;

    mostrarModalUsuario(usuario);

}

// Mostrar tarjeta del usuario
function mostrarModalUsuario(usuario) {

    let modal =
        document.getElementById("modalUsuario");

    if (!modal) {

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <div id="modalUsuario" class="modalUsuario">

                <div class="tarjetaUsuario">

                    <button
                        class="btnCerrarModal"
                        onclick="cerrarModalUsuario()">
                        ×
                    </button>

                    <h2 id="modalNombreUsuario"></h2>

                    <p>
                        <strong>ID:</strong>
                        <span id="modalIdUsuario"></span>
                    </p>

                    <p>
                        <strong>Correo:</strong>
                        <span id="modalCorreoUsuario"></span>
                    </p>

                    <p>
                        <strong>Rol:</strong>
                        <span id="modalRolUsuario"></span>
                    </p>

                </div>

            </div>
            `
        );

        modal =
            document.getElementById("modalUsuario");
    }

    document.getElementById(
        "modalNombreUsuario"
    ).textContent =
        usuario.nombre;

    document.getElementById(
        "modalIdUsuario"
    ).textContent =
        usuario.id;

    document.getElementById(
        "modalCorreoUsuario"
    ).textContent =
        usuario.correo;

    const rol =
        document.getElementById("modalRolUsuario");

    rol.textContent =
        usuario.rol;

    rol.className =
        usuario.rol === "Admin"
            ? "rolAdmin"
            : "rolUsuario";

    modal.style.display =
        "flex";

}

// Cerrar tarjeta
function cerrarModalUsuario() {

    const modal =
        document.getElementById("modalUsuario");

    if (modal) {
        modal.style.display =
            "none";
    }

}

// Cargar artículos pendientes
async function cargarPendientes() {

    try {

        const response =
            await fetch(
                `${API_URL}/articulos/pendientes`,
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

        const lista =
            document.getElementById(
                "listaPendientes"
            );

        lista.innerHTML = "";

        if (articulos.length === 0) {

            lista.innerHTML =
                "<p>No hay artículos pendientes.</p>";

            return;
        }

        articulos.forEach(a => {

            lista.innerHTML += `
                <div class="articuloPendiente">

                    <h3>
                        ${a.titulo}
                    </h3>

                    <span class="estadoPendiente">
                        Pendiente
                    </span>

                    <div class="accionesModeracion">

                        <button onclick="verArticulo(${a.id})">
                            Ver
                        </button>

                        <button onclick="aprobarArticulo(${a.id})">
                            Aprobar
                        </button>

                        <button onclick="rechazarArticulo(${a.id})">
                            Rechazar
                        </button>

                    </div>

                </div>
            `;
        });

    }
    catch {

        console.log(
            "Error pendientes"
        );

    }

}

// Ver artículo pendiente
function verArticulo(id) {

    window.location.href =
        `detalleArticulo.html?id=${id}`;

}

// Aprobar artículo
async function aprobarArticulo(id) {

    if (!confirm("¿Aprobar este artículo?"))
        return;

    try {

        const response =
            await fetch(
                `${API_URL}/articulos/${id}/aprobar`,
                {
                    method: "PUT",

                    headers: {
                        Authorization:
                            `Bearer ${getToken()}`
                    }
                }
            );

        if (!response.ok)
            throw new Error();

        cargarPendientes();
        cargarEstadisticas();

    }
    catch {

        alert(
            "No se pudo aprobar el artículo"
        );

    }

}

// Rechazar artículo
async function rechazarArticulo(id) {

    if (!confirm("¿Rechazar este artículo?"))
        return;

    try {

        const response =
            await fetch(
                `${API_URL}/articulos/${id}/rechazar`,
                {
                    method: "PUT",

                    headers: {
                        Authorization:
                            `Bearer ${getToken()}`
                    }
                }
            );

        if (!response.ok)
            throw new Error();

        cargarPendientes();
        cargarEstadisticas();

    }
    catch {

        alert(
            "No se pudo rechazar el artículo"
        );

    }

}
// Hacer usuario admin
async function hacerAdmin(id) {

    if (!confirm("¿Hacer administrador a este usuario?"))
        return;

    await cambiarRolUsuario(id, "Admin");

}

// Hacer usuario normal
async function hacerUsuario(id) {

    if (!confirm("¿Cambiar este usuario a rol Usuario?"))
        return;

    await cambiarRolUsuario(id, "Usuario");

}

// Cambiar rol de usuario
async function cambiarRolUsuario(id, rol) {

    try {

        const response =
            await fetch(
                `${API_URL}/usuarios/${id}/rol`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization:
                            `Bearer ${getToken()}`
                    },

                    body: JSON.stringify({
                        rol: rol
                    })
                }
            );

        if (!response.ok)
            throw new Error();

        alert("Rol actualizado correctamente");

        cargarUsuarios();

    }
    catch {

        alert("No se pudo cambiar el rol");

    }

}