import { CharacterT } from "@/types/RickYMorty";
import "./styles.css"
import Link from "next/link";

type CharacterParams = {
    character: CharacterT
}

const CharacterCard = ({ character }: CharacterParams) => {

    return (
        <div>
            <Link href={`/character/${character.id}`}>
                <img src={character.image} />
                <div>
                    <h1>{character.name}</h1>
                    <p>{character.gender}</p>
                    <p>{character.status}</p>
                </div>
            </Link>
        </div>
    )

}

export default CharacterCard;