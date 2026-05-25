"use client";

import api from "@/api/api";
import CharacterDetailCard from "@/app/components/CharacterDetailCard";
import { CharacterT } from "@/types/RickYMorty";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";


const CharacterPage = () => {

    const params = useParams();
    const id = params.id

    const [character, setCharacter] = useState<CharacterT | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    const fetchCharacter = () => {

        api.get(`/character/${id}`)
            .then((response) => {
                setCharacter(response.data);
            })
            .catch((e) => {
                console.log(e);
                setError("No se ha podido cargar el personaje");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchCharacter();
    }, [id]);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (error) {
        return <h1>{error}</h1>;
    }

    if (!character) {
        return <h1>No se ha encontrado el personaje</h1>;
    }

    return (
        <div>
            <div>
                <CharacterDetailCard character={character}/>
            </div>
        </div>
    );

}

export default CharacterPage;