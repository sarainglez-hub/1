const container = document.getElementById('lista-pokemon');
const inputBusca = document.getElementById('busca');
let todosPokemons = [];

// Função que chama a PokéAPI
async function buscarPokemons() {
    for (let i = 1; i <= 20; i++) {
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        const dados = await resposta.json();
        todosPokemons.push(dados);
    }
    mostrarPokemons(todosPokemons);
}

function mostrarPokemons(lista) {
    container.innerHTML = '';
    lista.forEach(pokemon => {
        const tipo = pokemon.types[0].type.name;
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <h3>#${pokemon.id} - ${pokemon.name}</h3>
            <p>Tipo: <strong>${tipo}</strong></p>
        `;
        container.appendChild(card);
    });
}

// Filtro de pesquisa
inputBusca.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const filtrados = todosPokemons.filter(p => p.name.includes(termo));
    mostrarPokemons(filtrados);
});

buscarPokemons();