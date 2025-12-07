async function buscarPokemon() {
    const input = document.getElementById("pokemonId");
    const id = input.value.trim();
    const mensaje = document.getElementById("mensaje");
    const card = document.getElementById("cardPokemon");

    mensaje.textContent = "";
    card.style.display = "none";

    if (!id) {
        mensaje.textContent = "Por favor ingresa un ID.";
        return;
    }

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

        if (!res.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const data = await res.json();

        const nombre = data.name;
        const sprite = data.sprites.front_default;
        const pesoKg = data.weight / 10;   
        const alturaM = data.height / 10;  
        const habilidades = data.abilities
            .map(obj => obj.ability.name)
            .join(", ");

        document.getElementById("pokemonImg").src = sprite;
        document.getElementById("pokemonImg").alt = nombre;
        document.getElementById("pokemonName").textContent = nombre;
        document.getElementById("pokemonIdText").textContent = data.id;
        document.getElementById("pokemonWeight").textContent = pesoKg;
        document.getElementById("pokemonHeight").textContent = alturaM;
        document.getElementById("pokemonAbilities").textContent = habilidades;

        card.style.display = "block";
    } catch (error) {
        mensaje.textContent = error.message;
    }
}