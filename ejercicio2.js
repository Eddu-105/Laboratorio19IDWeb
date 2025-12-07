function mostrarPesoAltura() {

    const id = prompt("Ingrese el ID del pokemón:");
    fetch(`https://pokeapi.co/api/v2/pokemon/pikachu`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokémon no encontrado");
            }
            return response.json();
        })
        .then(data =>{
            console.log("Altura del Pokémon:", data.height);
            console.log("Peso del Pokemón: ", data.weight)
        })
        .catch (error => {
            console.error("Error:", error.message);
        }) 
}
