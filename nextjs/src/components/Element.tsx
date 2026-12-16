export type Props = {pokemon : {
    id : number;
    name : string;
    image :string ;
    };
};

export default function Element ({pokemon} : Props){
    const {id, name,image} = pokemon;

    return(
        <div className = "card">
            <img src={image} alt = {name} />
            <p>N° {id}</p>
            <h3>{name}</h3>
        </div>
    );
}