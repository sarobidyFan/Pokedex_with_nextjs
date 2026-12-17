type Props = {
    params : Promise<{id: string}>;
};

async function getPokemon(id:string) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    const data = await response.json();

    return{
        id: data.id,
        name: data.name,
        image: data.sprites.front_default
    };
}

export default async function PokemonDetail({params}:Props) {
    const {id} = await params;
    const pokemon = await getPokemon(id);

    return (
        <main>
            <img src={pokemon.image} alt="pokemon.name"/>
            <div>
                <p>N° Code : {pokemon.id}</p>
                <h1>{pokemon.name}</h1>
            </div>
        </main>
    );
}

