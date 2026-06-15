const btnLogin =
    document.getElementById("btnLogin");

const mensaje =
    document.getElementById("mensajeLogin");

btnLogin.addEventListener("click", async () => {

    const correo =
        document.getElementById("correo").value;

    const password =
        document.getElementById("password").value;

    try {

        const respuesta = await fetch(
            `${API_URL}/usuarios/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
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

        guardarSesion(data);

        window.location.href =
            "index.html";

    }
    catch {

        mensaje.textContent =
            "Error de conexión";

    }

});