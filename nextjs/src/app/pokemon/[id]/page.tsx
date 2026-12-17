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
        <main className="pokemon-detail">
            <img src={pokemon.image} alt="pokemon.name" className="detail-image"/>
            <div className="detail-info">
                <p className="detail-number">N° Code : {pokemon.id}</p>
                <h1 className="detail-name">{pokemon.name}</h1>
            </div>
        </main>
    );
}

