// Mantiene el perfil seleccionado en el fragmento de la URL al navegar.
const clavePerfiles = "domiflix.perfiles";
const clavePerfilesEliminados = "domiflix.perfiles-eliminados";
const perfilesBase = ["anxo", "diego", "bampe"];
const datosPerfiles = {
    anxo: { nombre: "Anxo", foto: "../../imagenes/anxo.png" },
    diego: { nombre: "Diego", foto: "../../imagenes/Diego.png" },
    bampe: { nombre: "Bampe", foto: "../../imagenes/ivan.jpg" }
};
let perfilesGuardados = [];
let perfilesEliminados = [];
try {
    const guardados = window.localStorage.getItem(clavePerfiles);
    if (guardados) {
        const datos = JSON.parse(guardados);
        if (!Array.isArray(datos) || datos.some((perfil) =>
            !perfil || typeof perfil.id !== "string" || typeof perfil.name !== "string"
        )) {
            throw new Error("Los perfiles guardados tienen un formato no válido.");
        }
        perfilesGuardados = datos;
    }

    const eliminados = window.localStorage.getItem(clavePerfilesEliminados);
    if (eliminados) {
        const ids = JSON.parse(eliminados);
        if (!Array.isArray(ids) || ids.some((id) =>
            typeof id !== "string" || !perfilesBase.includes(id)
        )) {
            throw new Error("Los perfiles eliminados tienen un formato no válido.");
        }
        perfilesEliminados = [...new Set(ids)];
    }
} catch (error) {
    console.error("Error al leer los perfiles guardados:", error);
}

const perfiles = [
    ...perfilesBase.filter((perfil) => !perfilesEliminados.includes(perfil)),
    ...perfilesGuardados.map((perfil) => perfil.id)
];
const idiomas = ["en", "fr", "pt", "gl", "eu", "it", "de", "zh", "ja"];
const idiomaActual = new URLSearchParams(window.location.search).get("lang");
const enlacesOriginales = new WeakMap();

const selectorPerfil = document.querySelector(".selector-perfil");
const menuPerfiles = selectorPerfil?.querySelector(".opciones-perfil");
const avatarSeleccionado = selectorPerfil?.querySelector(".avatar");

perfilesEliminados.forEach((perfil) => {
    selectorPerfil?.querySelector(`#${perfil}.opcion-avatar`)?.remove();
    menuPerfiles?.querySelectorAll("a").forEach((enlace) => {
        if (new URL(enlace.href, window.location.href).hash.slice(1) === perfil) {
            enlace.remove();
        }
    });
});

perfilesGuardados.forEach((perfil) => {
    if (!menuPerfiles || !avatarSeleccionado) {
        return;
    }

    const inicial = Array.from(perfil.name)[0].toLocaleUpperCase("es");
    const avatar = document.createElement("span");
    avatar.className = "opcion-avatar";
    avatar.id = perfil.id;
    avatar.textContent = inicial;
    avatarSeleccionado.appendChild(avatar);

    const enlace = document.createElement("a");
    enlace.href = `proyecto.html#${perfil.id}`;
    enlace.setAttribute("aria-label", perfil.name);

    const icono = document.createElement("span");
    icono.className = "avatar";
    icono.setAttribute("aria-hidden", "true");
    icono.textContent = inicial;

    const nombre = document.createElement("span");
    nombre.className = "nombre-opcion-perfil";
    nombre.textContent = perfil.name;

    enlace.append(icono, nombre);
    enlace.addEventListener("click", () => {
        selectorPerfil.removeAttribute("open");
    });
    menuPerfiles.appendChild(enlace);
});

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
    const perfilUrl = window.location.hash.slice(1);
    const perfilActual = perfiles.includes(perfilUrl) ? perfilUrl : perfiles[0] || "";

    if (perfilUrl && !perfiles.includes(perfilUrl) && perfilActual) {
        window.location.hash = perfilActual;
        return;
    }

    if (perfilActual) {
        document.body.dataset.perfil = perfilActual;
    } else {
        delete document.body.dataset.perfil;
    }

    const datosPerfil = datosPerfiles[perfilActual] ||
        perfilesGuardados.find((perfil) => perfil.id === perfilActual);
    const resumenPerfil = selectorPerfil?.querySelector("summary");
    if (resumenPerfil) {
        let nombrePerfil = resumenPerfil.querySelector(".nombre-perfil-activo");
        if (!nombrePerfil) {
            nombrePerfil = document.createElement("span");
            nombrePerfil.className = "nombre-perfil-activo";
            resumenPerfil.insertBefore(nombrePerfil, resumenPerfil.querySelector(".flecha"));
        }

        nombrePerfil.textContent = datosPerfil?.nombre || datosPerfil?.name || "";
        resumenPerfil.setAttribute(
            "aria-label",
            datosPerfil ? `Perfil ${nombrePerfil.textContent}; cambiar de usuario` : "Cambiar de usuario"
        );
    }

    Object.entries(datosPerfiles).forEach(([id, perfil]) => {
        const avatares = [
            selectorPerfil?.querySelector(`.opcion-avatar#${id}`),
            selectorPerfil?.querySelector(`.opciones-perfil a[aria-label="${perfil.nombre}"] .avatar`)
        ];

        avatares.forEach((avatar) => {
            if (!avatar) {
                return;
            }

            const foto = document.createElement("img");
            foto.src = perfil.foto;
            foto.alt = "";
            avatar.replaceChildren(foto);
        });
    });

    perfilesGuardados.forEach((perfil) => {
        selectorPerfil?.querySelectorAll(".opcion-avatar").forEach((avatar) => {
            if (avatar.id === perfil.id) {
                avatar.style.display = avatar.id === perfilActual ? "flex" : "none";
            }
        });
    });

    document.querySelectorAll('a[href]').forEach((enlace) => {
        const hrefOriginal = enlacesOriginales.get(enlace);
        if (!hrefOriginal) {
            return;
        }
        const destino = new URL(hrefOriginal, window.location.href);

        if (destino.origin !== window.location.origin) {
            return;
        }

        const perfilDestino = destino.hash.slice(1);
        if (perfilActual && !perfiles.includes(perfilDestino)) {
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
