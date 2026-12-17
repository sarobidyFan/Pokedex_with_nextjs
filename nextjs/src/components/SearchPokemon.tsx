"use client";
import Element from "@/components/Element";
import { useState } from "react";

type Props = {
    pokemons : {
        id: number;
        name: string;
        image: string;
    }[];
};

export default function SearchPokemon({pokemons}: Props){
    const [search, setSearch] = useState("");
    const filteredPokemon = pokemons.filter(
        (pokemon)=> pokemon.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    );

    return (
        <div>
            <input type="text" 
                placeholder="Rechercher un pokemon..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />

            <div>
                {filteredPokemon.map((pokemon)=>
                    <Element key={pokemon.id} pokemon={pokemon}/>
                )}
            </div>

            {filteredPokemon.length === 0 && <p>Aucun pokemon trouvé</p>}
        </div>
    )
}