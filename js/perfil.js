// Mantiene el perfil seleccionado en el fragmento de la URL al navegar.
const perfiles = ["anxo", "diego", "bampe"];
const idiomas = ["en", "fr", "pt", "gl", "eu", "it", "de", "zh", "ja"];
const idiomaActual = new URLSearchParams(window.location.search).get("lang");
const enlacesOriginales = new WeakMap();

// Guarda los destinos originales para poder actualizar el perfil sin acumular fragmentos viejos.
document.querySelectorAll('a[href]').forEach((enlace) => {
    enlacesOriginales.set(enlace, enlace.getAttribute("href"));

    if (enlace.closest(".opciones-perfil")) {
        enlace.addEventListener("click", () => {
            enlace.closest("details").removeAttribute("open");
        });
    }
});

const actualizarPerfil = () => {
    const perfilActual = window.location.hash.slice(1);

    if (perfiles.includes(perfilActual)) {
        document.body.dataset.perfil = perfilActual;
    } else {
        delete document.body.dataset.perfil;
    }

    document.querySelectorAll('a[href]').forEach((enlace) => {
        const destino = new URL(enlacesOriginales.get(enlace), window.location.href);

        if (destino.origin !== window.location.origin) {
            return;
        }

        const perfilDestino = destino.hash.slice(1);
        if (perfiles.includes(perfilActual) && !perfiles.includes(perfilDestino)) {
            destino.hash = perfilActual;
        }

        if (idiomas.includes(idiomaActual)) {
            destino.searchParams.set("lang", idiomaActual);
        }

        enlace.href = destino.href;
    });
};

actualizarPerfil();
window.addEventListener("hashchange", actualizarPerfil);
