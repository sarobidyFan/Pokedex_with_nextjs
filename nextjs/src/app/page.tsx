import { SearchParamsContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import styles from "./page.module.css";
import Element from "@/components/Element";
import SearchPokemon from "@/components/SearchPokemon";

const url = "https://pokeapi.co/api/v2/pokemon?limit=20"

async function getPokemon(){
    const res = await fetch(url);
    const data = await res.json();

    const pokemons = await Promise.all(
        data.results.map(async (pokemon : {name: string; url: string}) => {
            const response = await fetch (pokemon.url);
            const details = await response.json();

            return {
                id: details.id,
                name: details.name,
                image: details.sprites.front_default
            };
        })
    )
    return pokemons;
}



export default async function Home() {

   const pokemons = await getPokemon();

    return <div>
        <h1 className="home-title">
            Pokémon
        </h1>
        <SearchPokemon pokemons={pokemons}/>
    </div>
}
