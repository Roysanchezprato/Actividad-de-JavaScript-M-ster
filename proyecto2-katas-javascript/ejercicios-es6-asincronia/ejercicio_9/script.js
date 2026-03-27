
const getRandomId = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getPokemon = async () => {
      const randomId = getRandomId(1, 151);
    const urlFinal = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

    try {
        const response = await fetch(urlFinal);
        const pokemon = await response.json();
        const pokemonImage = pokemon.sprites.front_default;


        const img$$ = document.querySelector('.random-image');
        img$$.src = pokemonImage;
        img$$.alt = pokemon.name;

        console.log(`¡Te ha tocado un ${pokemon.name}!`);

    } catch (error) {
        console.error("Vaya, el Pokémon se ha escapado:", error);
    }
};

getPokemon();