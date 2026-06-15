const btnRegistro =
    document.getElementById("btnRegistro");

const mensaje =
    document.getElementById("mensajeRegistro");

btnRegistro.addEventListener("click", async () => {

    const nombre =
        document.getElementById("nombre").value.trim();

    const correo =
        document.getElementById("correo").value.trim();

    const password =
        document.getElementById("password").value.trim();

    if (!nombre || !correo || !password) {

        mensaje.textContent =
            "Completa todos los campos";

        return;
    }

    try {

        const respuesta = await fetch(
            `${API_URL}/usuarios/registro`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre,
                    correo,
                    password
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
            "Usuario registrado correctamente";

        setTimeout(() => {

            window.location.href =
                "login.html";

        }, 1500);

    }
    catch {

        mensaje.textContent =
            "Error de conexión";

    }

});