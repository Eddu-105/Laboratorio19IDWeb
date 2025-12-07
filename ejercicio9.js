async function buscarPokemon() {
    const valor = document.getElementById("inputPoke").value.toLowerCase().trim();
    const error = document.getElementById("error");
    const card = document.getElementById("card");

    error.textContent = "";
    card.style.display = "none";

    if (!valor) {
        error.textContent = "Ingrese un nombre o ID.";
        return;
    }

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`);

        if (!res.ok) throw new Error("Pokémon no encontrado");

        const data = await res.json();

        document.getElementById("pokeName").textContent = data.name;
        document.getElementById("pokeImg").src = data.sprites.front_default;

        const tipos = data.types.map(t => t.type.name).join(", ");
        document.getElementById("pokeTypes").textContent = tipos;

        card.style.display = "block";

    } catch (err) {
        error.textContent = err.message;
    }
}
