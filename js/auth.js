// ===============================
// auth.js
// ===============================

function getToken() {
    return localStorage.getItem("token");
}

function getRol() {
    return localStorage.getItem("rol");
}

function getNombre() {
    return localStorage.getItem("nombreUsuario");
}

function getUserId() {
    return localStorage.getItem("usuarioId");
}

function estaLogueado() {
    return !!getToken();
}

function esAdmin() {
    return getRol() === "Admin";
}

// Guarda la sesión después del login
function guardarSesion(data) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuarioId", data.id);
    localStorage.setItem("nombreUsuario", data.nombre);
    localStorage.setItem("rol", data.rol);
}

// Headers para peticiones con token
function authHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    };
}

// Alias por si algún archivo usa este nombre
function getAuthHeaders() {
    return authHeaders();
}

// Verifica si hay sesión activa
function verificarSesion() {
    if (!estaLogueado()) {
        alert("Debes iniciar sesión.");
        window.location.href = "login.html";
        return false;
    }

    return true;
}

// Alias por si algún archivo usa este nombre
function protegerRuta() {
    return verificarSesion();
}

// Verifica si es admin
function protegerAdmin() {
    if (!estaLogueado()) {
        alert("Debes iniciar sesión.");
        window.location.href = "login.html";
        return false;
    }

    if (!esAdmin()) {
        alert("Acceso denegado.");
        window.location.href = "index.html";
        return false;
    }

    return true;
}

// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuarioId");
    localStorage.removeItem("nombreUsuario");
    localStorage.removeItem("rol");

    window.location.href = "index.html";
}

// Mostrar u ocultar botones del menú
function configurarMenu() {
    const token = getToken();
    const rol = getRol();

    const btnLogin = document.getElementById("btnLogin");
    const btnInicioSesion = document.getElementById("btnInicioSesion");
    const btnRegistro = document.getElementById("btnRegistro");

    const btnCerrarSesion = document.getElementById("btnCerrarSesion");
    const btnPerfil = document.getElementById("btnPerfil");
    const btnFavoritos = document.getElementById("btnFavoritos");
    const btnFavoritosMenu = document.getElementById("btnFavoritosMenu");
    const btnCrearArticulo = document.getElementById("btnCrearArticulo");
    const btnNuevoArticulo = document.getElementById("btnNuevoArticulo");
    const btnAdmin = document.getElementById("btnAdmin");

    const esFormularioLogin =
        document.getElementById("mensajeLogin") !== null;

    const esFormularioRegistro =
        document.getElementById("mensajeRegistro") !== null;

    // Sin sesión
    if (!token) {
        if (btnCerrarSesion) btnCerrarSesion.style.display = "none";
        if (btnPerfil) btnPerfil.style.display = "none";
        if (btnFavoritos) btnFavoritos.style.display = "none";
        if (btnFavoritosMenu) btnFavoritosMenu.style.display = "none";
        if (btnCrearArticulo) btnCrearArticulo.style.display = "none";
        if (btnNuevoArticulo) btnNuevoArticulo.style.display = "none";
        if (btnAdmin) btnAdmin.style.display = "none";

        if (btnLogin && !esFormularioLogin) {
            btnLogin.style.display = "inline-block";
            btnLogin.onclick = () => {
                window.location.href = "login.html";
            };
        }

        if (btnInicioSesion) {
            btnInicioSesion.style.display = "inline-block";
            btnInicioSesion.onclick = () => {
                window.location.href = "login.html";
            };
        }

        if (btnRegistro && !esFormularioRegistro) {
            btnRegistro.style.display = "inline-block";
            btnRegistro.onclick = () => {
                window.location.href = "registro.html";
            };
        }

        return;
    }

    // Con sesión
    if (btnLogin && !esFormularioLogin) btnLogin.style.display = "none";
    if (btnInicioSesion) btnInicioSesion.style.display = "none";
    if (btnRegistro && !esFormularioRegistro) btnRegistro.style.display = "none";

    if (btnCerrarSesion) btnCerrarSesion.style.display = "inline-block";
    if (btnPerfil) btnPerfil.style.display = "inline-block";
    if (btnFavoritos) btnFavoritos.style.display = "inline-block";
    if (btnFavoritosMenu) btnFavoritosMenu.style.display = "inline-block";
    if (btnCrearArticulo) btnCrearArticulo.style.display = "inline-block";
    if (btnNuevoArticulo) btnNuevoArticulo.style.display = "inline-block";

    if (btnAdmin) {
        btnAdmin.style.display =
            rol === "Admin" ? "inline-block" : "none";

        btnAdmin.onclick = () => {
            window.location.href = "admin.html";
        };
    }

    if (btnCerrarSesion) {
        btnCerrarSesion.onclick = cerrarSesion;
    }
}

document.addEventListener("DOMContentLoaded", configurarMenu);