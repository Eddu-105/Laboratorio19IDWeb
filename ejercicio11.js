async function buscarStats() {
    const valor = document.getElementById("inputPoke").value.trim().toLowerCase();
    const tabla = document.getElementById("statsTable");
    tabla.innerHTML = "";

    if (!valor) {
        tabla.innerHTML = "<tr><td colspan='2'>Ingrese un Pokémon válido</td></tr>";
        return;
    }

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`);
        if (!res.ok) throw new Error("Pokémon no encontrado");

        const data = await res.json();

        data.stats.forEach(s => {
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${s.stat.name}</td>
                <td>${s.base_stat}</td>
            `;

            tabla.appendChild(fila);
        });

    } catch (err) {
        tabla.innerHTML = `<tr><td colspan="2">${err.message}</td></tr>`;
    }
}