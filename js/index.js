document.addEventListener("DOMContentLoaded", () => {

    cargarDestacados();

    configurarMenu();

    document
        .getElementById("btnExplorar")
        ?.addEventListener("click", () => {

        location.href =
            "articulos.html";

    });

});

async function cargarDestacados(){

    const contenedor =
        document.getElementById(
            "contenedorArticulos"
        );

    try{

        const response =
            await fetch(`${API_URL}/articulos`);

        const articulos =
            await response.json();

        const destacados =
            articulos.slice(0,6);

        destacados.forEach(a => {

            contenedor.innerHTML += `
            <div class="articuloCard">

                <h3>${a.titulo}</h3>

                <p>
                    ${a.contenido.substring(0,120)}...
                </p>

            </div>
            `;

        });

    }
    catch{

        contenedor.innerHTML =
            "No se pudieron cargar artículos";

    }

}

function configurarMenu(){

    const token =
        localStorage.getItem("token");

    const rol =
        localStorage.getItem("rol");

    if(token){

        document.getElementById(
            "btnCerrarSesion"
        ).style.display = "inline-block";

        if(rol==="Admin"){

            document.getElementById(
                "btnAdmin"
            ).style.display = "inline-block";

        }

    }
    else{

        document.getElementById(
            "btnLogin"
        ).style.display = "inline-block";

        document.getElementById(
            "btnRegistro"
        ).style.display = "inline-block";

    }

    document
        .getElementById("btnCerrarSesion")
        ?.addEventListener("click", () => {

        localStorage.clear();

        location.href =
            "login.html";

    });

}