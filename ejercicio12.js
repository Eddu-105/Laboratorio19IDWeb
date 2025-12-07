const listaPokemones = [];
let inicio = 0;

async function cargarPokemones() {
    for (let id = 1; id <= 12; id++) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await res.json();

        listaPokemones.push({
            id: data.id,
            nombre: data.name,
            img: data.sprites.front_default
        });
    }

    mostrarTarjetas();
}

function mostrarTarjetas() {
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    const fin = inicio + 3;

    const grupo = listaPokemones.slice(inicio, fin);

    grupo.forEach(poke => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("card");

        tarjeta.innerHTML = `
            <img src="${poke.img}" alt="${poke.nombre}">
            <h3>${poke.nombre}</h3>
            <p>ID: ${poke.id}</p>
        `;

        contenedor.appendChild(tarjeta);
    });

    actualizarBotones();
}

function mostrarSiguiente() {
    if (inicio + 3 < listaPokemones.length) {
        inicio += 3;
        mostrarTarjetas();
    }
}

function mostrarAnterior() {
    if (inicio - 3 >= 0) {
        inicio -= 3;
        mostrarTarjetas();
    }
}

function actualizarBotones() {
    const btnAnterior = document.getElementById("btnAnterior");
    const btnSiguiente = document.getElementById("btnSiguiente");

    btnAnterior.disabled = inicio === 0;
    btnSiguiente.disabled = inicio + 3 >= listaPokemones.length;
}

cargarPokemones();