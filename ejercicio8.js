const listaPokemones = [];

async function cargarPokemones() {
    for (let id = 1; id <= 10; id++) {

        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await res.json();

        listaPokemones.push({
            id: data.id,
            nombre: data.name,
            img: data.sprites.front_default
        });
    }

    mostrarPokemones();
}

function mostrarPokemones() {
    const contenedor = document.getElementById("contenedor");

    listaPokemones.forEach(poke => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("card");

        tarjeta.innerHTML = `
            <img src="${poke.img}" alt="${poke.nombre}">
            <h3>${poke.nombre}</h3>
            <p>ID: ${poke.id}</p>
        `;

        contenedor.appendChild(tarjeta);
    });
}

cargarPokemones();