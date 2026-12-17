import Link from "next/link";

export type Props = {pokemon : {
    id : number;
    name : string;
    image :string ;
    };
};

export default function Element ({pokemon} : Props){
    const {id, name,image} = pokemon;

    return(
        <Link href={`/pokemon/${id}`} className="pokemon-card">
            <img src={image} alt={name} className="pokemon-image" />
            <p className="pokemon-number">N° {id}</p>
            <h2 className="pokemon-name">{name}</h2>
        </Link>
            );
}