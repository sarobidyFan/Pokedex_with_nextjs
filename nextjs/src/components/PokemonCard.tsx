interface PokemonCardProps{
    name: string;
    number : number;
    image : string;
}

export default function PokemonCard({
    name, number, image
} : PokemonCardProps){
    return(
        <div> 
            <img src={image} alt={name}></img>
            <p>#{number}</p>
            <h2>{name}</h2>
        </div>
    );
} 