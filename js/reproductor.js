(function () {
    const reproductor = document.getElementById("trailer-contenido");

    if (reproductor) {
        iniciarReproductor();
    } else {
        activarTarjetas();
    }

    function activarTarjetas() {
        document.querySelectorAll(".tarjeta-contenido").forEach(function (tarjeta) {
            const titulo = tarjeta.querySelector("h3");

            if (!titulo) {
                return;
            }

            const tipo = obtenerTipo(titulo);
            tarjeta.setAttribute("role", "link");
            tarjeta.setAttribute("tabindex", "0");
            tarjeta.setAttribute(
                "aria-label",
                "Abrir reproductor de " + (tipo === "serie" ? "la serie: " : "la película: ") +
                    titulo.textContent.trim()
            );

            tarjeta.addEventListener("click", function (evento) {
                if (evento.target.closest("a, button, input, select")) {
                    return;
                }

                abrirReproductor(tarjeta, titulo, tipo);
            });

            tarjeta.addEventListener("keydown", function (evento) {
                if (evento.key === "Enter") {
                    evento.preventDefault();
                    abrirReproductor(tarjeta, titulo, tipo);
                }
            });
        });
    }

    function obtenerTipo(titulo) {
        const clave = titulo.getAttribute("data-traduccion") || "";
        return clave.indexOf("serie.") === 0 ? "serie" : "pelicula";
    }

    function obtenerCartel(tarjeta) {
        const imagen = tarjeta.querySelector(".arte-cartel img");

        if (imagen) {
            return imagen.src;
        }

        const arte = tarjeta.querySelector(".arte-cartel");

        if (!arte) {
            return "";
        }

        const coincidencia = window.getComputedStyle(arte).backgroundImage.match(/url\(["']?(.*?)["']?\)/);
        return coincidencia ? new URL(coincidencia[1], document.baseURI).href : "";
    }

    function obtenerIdentificador(cartel, titulo) {
        if (cartel) {
            const ruta = new URL(cartel, document.baseURI);
            const nombre = decodeURIComponent(ruta.pathname.split("/").pop());
            return nombre.replace(/\.[^.]+$/, "").toLowerCase();
        }

        return titulo
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    function abrirReproductor(tarjeta, titulo, tipo) {
        const cartel = obtenerCartel(tarjeta);
        const destino = new URL("reproductor.html", window.location.href);

        destino.searchParams.set("tipo", tipo);
        destino.searchParams.set("titulo", titulo.textContent.trim());
        destino.searchParams.set("identificador", obtenerIdentificador(cartel, titulo.textContent.trim()));

        if (cartel) {
            destino.searchParams.set("cartel", cartel);
        }

        window.location.href = destino.href;
    }

    function iniciarReproductor() {
        const parametros = new URLSearchParams(window.location.search);
        const tipo = parametros.get("tipo") === "serie" ? "serie" : "pelicula";
        const titulo = parametros.get("titulo") || "Contenido";
        const cartel = parametros.get("cartel") || "";

        document.getElementById("titulo-contenido").textContent = titulo;
        document.getElementById("tipo-contenido").textContent = tipo === "serie" ? "Serie" : "Película";
        document.title = titulo + " - Domiflix";
        document.getElementById("volver-catalogo").href =
            tipo === "serie" ? "series.html" : "peliculas.html";
        const consulta = encodeURIComponent(titulo + " tráiler oficial español");
        reproductor.src = "https://www.youtube.com/embed?listType=search&list=" + consulta;
        reproductor.title = "Tráiler oficial de " + titulo;
    }
})();
