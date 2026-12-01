const clavePerfiles = "domiflix.perfiles";
const clavePerfilesEliminados = "domiflix.perfiles-eliminados";
const perfilesIniciales = [
    { id: "anxo", name: "Anxo" },
    { id: "diego", name: "Diego" },
    { id: "bampe", name: "Bampe" }
];
const listaPerfiles = document.querySelector(".perfiles");
const botonAnadir = document.querySelector(".boton-anadir-perfil");
const formulario = document.querySelector("#formulario-perfil");
const campoNombre = document.querySelector("#nombre-perfil");
const mensajeError = document.querySelector(".error-perfil");
const perfilesNuevos = [];
const perfilesEliminados = [];
let almacenamientoDisponible = true;

const mostrarError = (mensaje) => {
    mensajeError.textContent = mensaje;
    if (mensaje) {
        formulario.hidden = false;
        botonAnadir.setAttribute("aria-expanded", "true");
    }
};

const leerPerfiles = () => {
    const guardados = localStorage.getItem(clavePerfiles);
    if (!guardados) {
        return [];
    }

    const perfiles = JSON.parse(guardados);
    if (!Array.isArray(perfiles) || perfiles.some((perfil) =>
        !perfil || typeof perfil.id !== "string" || typeof perfil.name !== "string"
    )) {
        throw new Error("Los perfiles guardados tienen un formato no válido.");
    }

    return perfiles;
};

const leerPerfilesEliminados = () => {
    const guardados = localStorage.getItem(clavePerfilesEliminados);
    if (!guardados) {
        return [];
    }

    const ids = JSON.parse(guardados);
    if (!Array.isArray(ids) || ids.some((id) =>
        typeof id !== "string" || !perfilesIniciales.some((perfil) => perfil.id === id)
    )) {
        throw new Error("Los perfiles eliminados tienen un formato no válido.");
    }

    return [...new Set(ids)];
};

const crearBotonEliminar = (perfil, tarjeta) => {
    const botonEliminar = document.createElement("button");
    botonEliminar.className = "eliminar-perfil";
    botonEliminar.type = "button";
    botonEliminar.setAttribute("aria-label", `Eliminar perfil ${perfil.name}`);
    botonEliminar.title = `Eliminar perfil ${perfil.name}`;
    botonEliminar.textContent = "×";
    botonEliminar.addEventListener("click", () => eliminarPerfil(perfil, tarjeta));
    return botonEliminar;
};

const crearTarjeta = (perfil) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "perfil-creado";

    const enlace = document.createElement("a");
    enlace.className = "enlace-perfil";
    enlace.href = `../03-proyecto/proyecto.html#${perfil.id}`;

    const icono = document.createElement("span");
    icono.className = "icono-perfil";
    icono.setAttribute("aria-hidden", "true");
    icono.textContent = Array.from(perfil.name)[0].toLocaleUpperCase("es");

    const nombre = document.createElement("span");
    nombre.textContent = perfil.name;

    enlace.append(icono, nombre);
    tarjeta.append(enlace, crearBotonEliminar(perfil, tarjeta));
    listaPerfiles.insertBefore(tarjeta, botonAnadir);
};

const envolverPerfilesIniciales = () => {
    listaPerfiles.querySelectorAll("a.enlace-perfil").forEach((enlace) => {
        const id = enlace.getAttribute("href").split("#").pop();
        const perfil = perfilesIniciales.find((inicial) => inicial.id === id);
        if (!perfil) {
            return;
        }

        if (perfilesEliminados.includes(perfil.id)) {
            enlace.remove();
            return;
        }

        const tarjeta = document.createElement("div");
        tarjeta.className = "perfil-creado";
        enlace.before(tarjeta);
        tarjeta.append(enlace, crearBotonEliminar(perfil, tarjeta));
    });
};

const eliminarPerfil = (perfil, tarjeta) => {
    if (!window.confirm(`¿Quieres eliminar el perfil «${perfil.name}»?`)) {
        return;
    }

    try {
        if (perfilesIniciales.some((inicial) => inicial.id === perfil.id)) {
            const idsActualizados = [...perfilesEliminados, perfil.id];
            localStorage.setItem(clavePerfilesEliminados, JSON.stringify(idsActualizados));
            perfilesEliminados.push(perfil.id);
        } else {
            const indice = perfilesNuevos.findIndex((guardado) => guardado.id === perfil.id);
            if (indice < 0) {
                return;
            }

            const perfilesActualizados = perfilesNuevos.filter((guardado) => guardado.id !== perfil.id);
            localStorage.setItem(clavePerfiles, JSON.stringify(perfilesActualizados));
            perfilesNuevos.splice(indice, 1);
        }
        tarjeta.remove();
    } catch (error) {
        mostrarError("No se pudo borrar el perfil. Comprueba el almacenamiento del navegador.");
        console.error("Error al borrar el perfil:", error);
    }
};

const renderizarPerfiles = () => {
    perfilesNuevos.forEach(crearTarjeta);
};

try {
    perfilesNuevos.push(...leerPerfiles());
    perfilesEliminados.push(...leerPerfilesEliminados());
} catch (error) {
    almacenamientoDisponible = false;
    mostrarError("No se pudieron cargar los perfiles guardados.");
    console.error("Error al leer los perfiles guardados:", error);
}

envolverPerfilesIniciales();
renderizarPerfiles();

botonAnadir.addEventListener("click", () => {
    formulario.hidden = false;
    botonAnadir.setAttribute("aria-expanded", "true");
    campoNombre.focus();
});

formulario.querySelector(".cancelar-perfil").addEventListener("click", () => {
    formulario.hidden = true;
    botonAnadir.setAttribute("aria-expanded", "false");
    mostrarError("");
    botonAnadir.focus();
});

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mostrarError("");

    if (!almacenamientoDisponible) {
        mostrarError("No se puede guardar el perfil en este navegador.");
        return;
    }

    const name = campoNombre.value.trim();
    if (!name) {
        mostrarError("Escribe un nombre para el perfil.");
        campoNombre.focus();
        return;
    }

    const nombresExistentes = [
        ...perfilesIniciales.filter((perfil) => !perfilesEliminados.includes(perfil.id)),
        ...perfilesNuevos
    ]
        .map((perfil) => perfil.name.toLocaleLowerCase("es"));
    if (nombresExistentes.includes(name.toLocaleLowerCase("es"))) {
        mostrarError("Ya existe un perfil con ese nombre.");
        campoNombre.focus();
        return;
    }

    const baseId = `usuario-${name.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "perfil"}`;
    let id = baseId;
    let sufijo = 2;
    while ([...perfilesIniciales, ...perfilesNuevos].some((perfil) => perfil.id === id)) {
        id = `${baseId}-${sufijo}`;
        sufijo += 1;
    }

    const nuevoPerfil = { id, name };
    try {
        const perfilesActualizados = [...perfilesNuevos, nuevoPerfil];
        localStorage.setItem(clavePerfiles, JSON.stringify(perfilesActualizados));
        perfilesNuevos.push(nuevoPerfil);
        crearTarjeta(nuevoPerfil);
        formulario.reset();
        formulario.hidden = true;
        botonAnadir.setAttribute("aria-expanded", "false");
        botonAnadir.focus();
    } catch (error) {
        mostrarError("No se pudo guardar el perfil. Comprueba el almacenamiento del navegador.");
        console.error("Error al guardar el perfil:", error);
    }
});
