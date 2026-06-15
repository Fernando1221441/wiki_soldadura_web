document.addEventListener("DOMContentLoaded", () => {

    if (!estaLogueado()) {

        window.location.href =
            "login.html";

        return;
    }

    cargarCategorias();

    document
        .getElementById("btnPublicar")
        .addEventListener(
            "click",
            guardarArticulo
        );

    document
        .getElementById("btnLimpiar")
        .addEventListener(
            "click",
            limpiarFormulario
        );

});

async function cargarCategorias() {

    try {

        const respuesta =
            await fetch(
                `${API_URL}/categorias`
            );

        const categorias =
            await respuesta.json();

        const select =
            document.getElementById(
                "categoria"
            );

        select.innerHTML =
            `<option value="">
                Seleccione una categoría
            </option>`;

        categorias.forEach(categoria => {

            select.innerHTML += `
            
            <option value="${categoria.id}">
                ${categoria.nombre}
            </option>
            
            `;

        });

    }
    catch {

        console.log(
            "Error cargando categorías"
        );

    }

}

async function guardarArticulo() {

    const titulo =
        document.getElementById("titulo")
            .value
            .trim();

    const contenido =
        document.getElementById("contenido")
            .value
            .trim();

    const categoriaId =
        document.getElementById("categoria")
            .value;

    const mensaje =
        document.getElementById(
            "mensajePublicacion"
        );

    if (
        !titulo ||
        !contenido ||
        !categoriaId
    ) {

        mensaje.textContent =
            "Completa todos los campos";

        return;
    }

    try {

        const respuesta =
            await fetch(
                `${API_URL}/articulos`,
                {
                    method: "POST",
                    headers: authHeaders(),
                    body: JSON.stringify({
                        titulo,
                        contenido,
                        categoriaId:
                            parseInt(
                                categoriaId
                            )
                    })
                }
            );

        const data =
            await respuesta.json();

        if (!respuesta.ok) {

            mensaje.textContent =
                data;

            return;
        }

        mensaje.textContent =
            "Artículo enviado para revisión";

        limpiarFormulario();

    }
    catch {

        mensaje.textContent =
            "Error de conexión";

    }

}

function limpiarFormulario() {

    document.getElementById(
        "titulo"
    ).value = "";

    document.getElementById(
        "contenido"
    ).value = "";

    document.getElementById(
        "categoria"
    ).selectedIndex = 0;

}

const btnGuardar =
    document.getElementById(
        "btnGuardarBorrador"
    );

if (btnGuardar) {

    btnGuardar.addEventListener(
        "click",
        () => {

            alert(
                "La función borrador aún no existe en el servidor."
            );

        }
    );

}