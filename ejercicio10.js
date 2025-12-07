async function mostrarStats() {
    const valor = document.getElementById("pokeInput").value.trim().toLowerCase();
    const lista = document.getElementById("statsList");
    lista.innerHTML = "";

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`);
        if (!res.ok) throw new Error("Pokémon no encontrado");

        const data = await res.json();

        data.stats.forEach(stat => {
            const item = document.createElement("li");
            item.textContent = `${stat.stat.name}: ${stat.base_stat}`;
            lista.appendChild(item);
        });

    } catch (err) {
        const item = document.createElement("li");
        item.textContent = err.message;
        lista.appendChild(item);
    }
}