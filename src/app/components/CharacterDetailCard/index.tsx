import { CharacterT } from "@/types/RickYMorty"

type CharacterDetailParams = {
    character:CharacterT
}

const CharacterDetailCard = ({character}: CharacterDetailParams) => {

    return(
        <div>
            <div>
                <h1>Nombre: {character.name}</h1>
                <p>Género: {character.gender}</p>
                <p>Estado: {character.status}</p>
                <p>Especie: {character.species}</p>
                <p>ID: {character.id}</p>
                <p>Origen: {character.origin.name}</p>
                <p>Location: {character.location.name}</p>
            </div>
            
        </div>
    )
}

export default CharacterDetailCard;