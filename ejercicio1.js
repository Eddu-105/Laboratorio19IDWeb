function mostrarNombre() {

    const id = prompt("Ingrese el ID del pokemón:");
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokémon no encontrado");
            }
            return response.json();
        })
        .then(data =>{
            console.log("Nombre del Pokémon:", data.name);
        })
        .catch (error => {
            console.error("Error:", error.message);
        }) 
}
