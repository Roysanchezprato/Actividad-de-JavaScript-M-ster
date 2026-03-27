const url = "https://thronesapi.com/api/v2/Characters";


const getCharacters = async () => {
    try {
        const response = await fetch(url);
        const characters = await response.json();
        printCharacters(characters);
        setupEventListener();
    } catch (error) {
        console.error("Error al obtener personajes:", error);
    }
};


const printCharacters = (characters) => {
    const select$$ = document.querySelector('#character-list');

    characters.forEach(character => {
        const option$$ = document.createElement('option');
        option$$.value = character.imageUrl;
        option$$.textContent = character.fullName;
        select$$.appendChild(option$$);
    });
};


const setupEventListener = () => {
    const select$$ = document.querySelector('#character-list');
    const img$$ = document.querySelector('.character-image');
    select$$.addEventListener('change', (event) => {
        img$$.src = event.target.value;
        img$$.alt = "Imagen del personaje";
    });
};

getCharacters();