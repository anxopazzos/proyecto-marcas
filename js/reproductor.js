(function () {
    const video = document.getElementById("video-contenido");
    const youtubeFrame = document.getElementById("trailer-contenido");
    const videos = {
        "one-piece": "../../videos/series/one-piece-trailer-web.mp4",
        "stranger-things": "../../videos/series/stranger-things-trailer-web.mp4",
        "wednesday": "../../videos/series/wednesday-trailer-web.mp4",
        "dark": "../../videos/series/dark-trailer-web.mp4",
        "money-heist": "../../videos/series/money-heist-trailer-web.mp4",
        "the-crown": "../../videos/series/the-crown-trailer-web.mp4",
        "the-witcher": "../../videos/series/the-witcher-trailer-web.mp4",
        "the-last-of-us": "../../videos/series/the-last-of-us-trailer-web.mp4",
        "the-bear": "../../videos/series/the-bear-trailer-web.mp4",
        "black-mirror": "../../videos/series/black-mirror-trailer-web.mp4",
        "night-agent": "../../videos/series/night-agent-trailer-web.mp4",
        "bridgerton": "../../videos/series/bridgerton-trailer-web.mp4",
        "avatar-last-airbender": "../../videos/series/avatar-last-airbender-trailer-web.mp4",
        "lupin": "../../videos/series/lupin-trailer-web.mp4",
        "mindhunter": "../../videos/series/mindhunter-trailer-web.mp4",
        "house-of-the-dragon": "../../videos/series/house-of-the-dragon-trailer-web.mp4",
        "the-sinner": "../../videos/series/the-sinner-trailer-web.mp4",
        "succession": "../../videos/series/succession-trailer-web.mp4",
        "ozark": "../../videos/series/ozark-trailer-web.mp4",
        "squid-game": "../../videos/series/squid-game-trailer-web.mp4",
        "the-gentlemen": "../../videos/series/the-gentlemen-trailer-web.mp4",
        "wheel-of-time": "../../videos/series/wheel-of-time-trailer-web.mp4",
        "queens-gambit": "../../videos/series/queens-gambit-trailer-web.mp4",
        "shadow-and-bone": "../../videos/series/shadow-and-bone-trailer-web.mp4",
        "sandman": "../../videos/series/sandman-trailer-web.mp4",
        "the-100": "../../videos/series/the-100-trailer-web.mp4",
        "rings-of-power": "../../videos/series/rings-of-power-trailer-web.mp4",
        "umbrella-academy": "../../videos/series/umbrella-academy-trailer-web.mp4",
        "breaking-bad": "../../videos/series/breaking-bad-trailer-web.mp4",
        "better-call-saul": "../../videos/series/better-call-saul-trailer-web.mp4",
        "peaky-blinders": "../../videos/series/peaky-blinders-trailer-web.mp4",
        "the-boys": "../../videos/series/the-boys-trailer-web.mp4",
        "the-office": "../../videos/series/the-office-trailer-web.mp4",
        "friends": "../../videos/series/friends-trailer-web.mp4",
        "brooklyn-nine-nine": "../../videos/series/brooklyn-nine-nine-trailer-web.mp4",
        "project-power": "../../videos/peliculas/project-power-trailer-web.mp4",
        "enola-holmes": "../../videos/peliculas/enola-holmes-trailer-web.mp4",
        "the-power-of-the-dog": "../../videos/peliculas/the-power-of-the-dog-trailer-web.mp4",
        "6-underground": "../../videos/peliculas/6-underground-trailer-web.mp4",
        "army-of-the-dead": "../../videos/peliculas/army-of-the-dead-trailer-web.mp4",
        "spenser-confidential": "../../videos/peliculas/spenser-confidential-trailer-web.mp4",
        "roma": "../../videos/peliculas/roma-trailer-web.mp4",
        "bird-box": "../../videos/peliculas/bird-box-trailer-web.mp4",
        "extraction-2": "../../videos/peliculas/extraction-2-trailer-web.mp4",
        "marriage-story": "../../videos/peliculas/marriage-story-trailer-web.mp4",
        "the-mother": "../../videos/peliculas/the-mother-trailer-web.mp4",
        "red-notice": "../../videos/peliculas/red-notice-trailer-web.mp4",
        "the-invisible-man": "../../videos/peliculas/the-invisible-man-trailer-web.mp4",
        "the-trial-of-the-chicago-7": "../../videos/peliculas/the-trial-of-the-chicago-7-trailer-web.mp4",
        "guillermo-del-toro-s-pinocchio": "../../videos/peliculas/guillermo-del-toro-s-pinocchio-trailer-web.mp4",
        "klaus": "../../videos/peliculas/klaus-trailer-web.mp4",
        "nimona": "../../videos/peliculas/nimona-trailer-web.mp4",
        "the-sea-beast": "../../videos/peliculas/the-sea-beast-trailer-web.mp4",
        "extraction": "../../videos/peliculas/extraction-trailer-web.mp4",
        "i-am-mother": "../../videos/peliculas/i-am-mother-trailer-web.mp4",
        "leo": "../../videos/peliculas/leo-trailer-web.mp4",
        "damsel": "../../videos/peliculas/damsel-trailer-web.mp4",
        "the-adam-project": "../../videos/peliculas/the-adam-project-trailer-web.mp4",
        "the-platform": "../../videos/peliculas/the-platform-trailer-web.mp4",
        "the-old-guard": "../../videos/peliculas/the-old-guard-trailer-web.mp4",
        "society-of-the-snow": "../../videos/peliculas/society-of-the-snow-trailer-web.mp4",
        "the-irishman": "../../videos/peliculas/the-irishman-trailer-web.mp4",
        "the-woman-king": "../../videos/peliculas/the-woman-king-trailer-web.mp4",
        "don-t-look-up": "../../videos/peliculas/don-t-look-up-trailer-web.mp4",
        "rebel-moon": "../../videos/peliculas/rebel-moon-trailer-web.mp4",
        "glass-onion": "../../videos/peliculas/glass-onion-trailer-web.mp4",
        "the-dig": "../../videos/peliculas/the-dig-trailer-web.mp4",
        "all-the-light-we-cannot-see": "../../videos/peliculas/all-the-light-we-cannot-see-trailer-web.mp4",
        "the-killer": "../../videos/peliculas/the-killer-trailer-web.mp4",
        "the-gray-man": "../../videos/peliculas/the-gray-man-trailer-web.mp4"
    };
    const youtubeVideos = {
        "one-piece": "6xRPkJkDPKc",
        "queens-gambit": "oZn3qSgmLqI",
        "shadow-and-bone": "b1WHQTbJ7vE",
        "sandman": "ZJXamnPUm0I",
        "the-100": "aDrsItJ_HU4",
        "rings-of-power": "maP_Kyy3DCA",
        "umbrella-academy": "0DAmWHxeoKw",
        "breaking-bad": "XZ8daibM3AE",
        "better-call-saul": "NWbrE9HxucA",
        "peaky-blinders": "2nsT9uQPIrk",
        "the-boys": "M1bhOaLV4FU",
        "the-office": "A7qOi8VyxG8",
        "friends": "oivOtxm5bx0",
        "brooklyn-nine-nine": "faJAT35j5Ss",
        "extraction": "L6P3nI6VnlY",
        "the-gray-man": "BmllggGO4pM",
        "the-old-guard": "aK-X2d0lJ_s",
        "rebel-moon": "_rHLOXbFZtI",
        "damsel": "iM150ZWovZM",
        "the-adam-project": "IE8HIsIrq4o",
        "the-woman-king": "3RDaPV_rJ1Y",
        "the-irishman": "WHXxVmeGQUc",
        "don-t-look-up": "RbIxYm3mKzI",
        "society-of-the-snow": "pDak4qLyF4Q",
        "the-power-of-the-dog": "LRDPo0CHrko",
        "the-trial-of-the-chicago-7": "FVb6EdKDBfU",
        "the-platform": "RlfooqeZcdY",
        "i-am-mother": "N5BKctcZxrM",
        "klaus": "taE3PwurhYM",
        "the-sea-beast": "P-E-IGQCsPo",
        "nimona": "f_fuHRyQbOc",
        "leo": "G_AEL-Xo5l8",
        "guillermo-del-toro-s-pinocchio": "Od2NW1sfRdA",
        "roma": "6BS27ngZtxg",
        "marriage-story": "BHi-a1n8t7M",
        "red-notice": "Pj0wz7zu3Ms",
        "project-power": "xw1vQgVaYNQ",
        "the-mother": "8BFdFeOS3oM",
        "spenser-confidential": "bgKEoHNi3Uc",
        "6-underground": "YLE85olJjp8",
        "extraction-2": "Y274jZs5s7s",
        "army-of-the-dead": "tI1JGPhYBS8",
        "bird-box": "INJ2bPFy108",
        "enola-holmes": "UqGZreSFd4g",
        "the-invisible-man": "WO_FJdiY9dA",
        "glass-onion": "gj5ibYSz8C0",
        "all-the-light-we-cannot-see": "QdE-JvKqpBQ",
        "the-dig": "JZQz0rkNajo",
        "the-killer": "5S7FR_HCg9g"
    };

    if (video && youtubeFrame) {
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
        const identificador = parametros.get("identificador");
        const videoLocal = videos[identificador];
        const videoYoutube = youtubeVideos[identificador];

        function mostrarYouTube() {
            video.hidden = true;
            youtubeFrame.hidden = false;
            youtubeFrame.title = "Tráiler oficial de " + titulo;
            youtubeFrame.src = videoYoutube
                ? "https://www.youtube-nocookie.com/embed/" + videoYoutube + "?autoplay=1&rel=0"
                : "https://www.youtube.com/embed?listType=search&list=" +
                    encodeURIComponent(titulo + " tráiler oficial español");
        }

        video.pause();
        video.removeAttribute("src");
        video.onerror = null;
        video.load();
        youtubeFrame.removeAttribute("src");
        video.hidden = true;
        youtubeFrame.hidden = true;

        if (videoLocal) {
            video.hidden = false;
            video.src = videoLocal;
            video.setAttribute("aria-label", "Tráiler de " + titulo);
            video.onerror = mostrarYouTube;
            video.load();
            video.play().catch(function () {
                // Algunos navegadores bloquean el autoplay con sonido; los controles siguen disponibles.
            });
        } else {
            mostrarYouTube();
        }

        if (cartel) {
            video.poster = cartel;
        }
    }
})();
