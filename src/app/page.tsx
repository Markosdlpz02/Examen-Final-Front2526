"use client";
import api from "@/api/api";
import { ResultCharactersT } from "@/types/RickYMorty";
import { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard";
import Paginador from "./components/Paginador";


const HomePage = () => {

  const [characters, setCharacters] = useState<ResultCharactersT | null> (null)
  const [loading, setLoading] = useState<boolean> (true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string>("");
  const [searchName, setSearchName] = useState<string>("");
  const [inputSearchName, setInputSearchName] = useState<string>("");

  const fetchCharactersByName = () => {
    try{
      api.get(`/character/?name=${searchName}`).then((response) => {
        setCharacters(response.data)
      }).finally(() => {
        setLoading(false);
      })

    }catch(e){
      console.log(e);
      setError("No se ha podido cargar el personaje");
    }
  }

  const fetchCharacters = () => {
    
    try{
      api.get(`/character?page=${page}`).then((response) => {
      setCharacters(response.data)
    }).finally (() => {
      setLoading(false);
    })
    }catch(e){
      console.log(e);
      setError("No se ha podido cargar el personaje");
    }
  }

  useEffect(() => {
    fetchCharacters()
  }, [page])

  useEffect(() => {
    fetchCharactersByName()
  }, [searchName])

  if(loading){
    <h1>Loading...</h1>
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  if (!characters) {
    return <h1>No se ha encontrado ningun personaje</h1>;
  }

  return(
    <div>
      <div>
        <input placeholder="Busca un personaje" value={inputSearchName} onChange={(e) => {
          setInputSearchName(e.target.value);
        }}></input>
        <button onClick={() => {
          setSearchName(inputSearchName);
          setPage(1);
        }}>
          Buscar
        </button>
      </div>
      {characters && characters.results.map((e)=>(<CharacterCard key={e.id} character={e}/>))}
      <Paginador next={!!characters?.info.next} prev={!!characters?.info.prev} page={page} setPage={(e)=>{setPage(e);}}/>
    </div>
  )
}

export default HomePage;