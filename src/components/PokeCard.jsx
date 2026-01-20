import { useEffect, useState } from "react"
import { getFullPokedexNumber, getPokedexNumber } from "../utils"
import TypeCard from "./TypeCard"
import Modal from "./Modal"

export default function PokeCard(props) {

    const { selectedPokemone } = props
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [skill,setSkill] = useState(null)
    const [loadingSkill , setLodingSkill]= useState(false)

    const { name, stats, height , abilities, types, moves, sprites } = data || {}

    const imgList = Object.keys(sprites || {}).filter(val => {
        if (!sprites[val]) { return false }
        if (["versions", "other"].includes(val)) { return false }
        return true
    })
    // console.log(imgList)

    async function fetchMoveData(move ,moveUrl) {
      if(loadingSkill || !localStorage || !moveUrl) {return}  

      // check cache for move
      let c = {}
      if (localStorage.getItem("pokemon-moves")){
        c = JSON.parse(localStorage.getItem("pokemon-moves"))
      }
      if (move in c) {
        setSkill(c[move])
        console.log("Found move in cache")
        return
      }
      try{
        setLodingSkill(true)
        const res = await fetch(moveUrl)
        const moveData = await res.json()
        console.log("Fetched move from API", moveData)
        const description = moveData?.flavor_text_entries.filter(val =>{
            return val.version_group.name = "firered-leafgreen"
         })[0]?.flavor_text

        const skillData = {
            name: move,
            description
        }

        setSkill(skillData)
        c[move] = skillData
        localStorage.setItem("pokemon-moves",JSON.stringify(c))
      }catch(err) { 
        console.log(err)
      } finally{
            setLodingSkill(false)
      }
    }

    useEffect(() => { 
        //if loading , exit logic 
        if (!localStorage) { return }

        //check if the selected pokemon information is available in the cache
        //1. define the cache
        let cache = {}
        if (localStorage.getItem("pokedex")) {
            cache = JSON.parse(localStorage.getItem("pokedex"))
            // console.log(cache)
        }
        //2.check if the selected pokemon in the cache, otherwise fetch from the API

        if (selectedPokemone in cache) {
            //red from cashe
            setData(cache[selectedPokemone])
            console.log("Found pokemon in cahe")
            return
        }

        //we passed all the cache stuff to no avail and now nees to fetch the data from the api

        async function fetchPokemndata() {
            setLoading(true)
            try {
                const baseUel = "https://pokeapi.co/api/v2/"
                const suffix = "pokemon/" + getPokedexNumber(selectedPokemone)
                const finalUrl = baseUel + suffix
                const res = await fetch(finalUrl)
                const pokemonData = await res.json()
                setData(pokemonData)
                console.log("Fetched pokemon data")
                cache[selectedPokemone] = pokemonData
                localStorage.setItem("pokedex", JSON.stringify(cache))
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }
            fetchPokemndata()
        //if we fetch from the api, make sure to save information to the cache for next time
    },[selectedPokemone])

    if (loading) {
        return (
            <div>
                <h4>Loding...</h4>
            </div>
        )
    }

    return (
        <div className="poke-card">
            {skill && 
            <Modal handleCloseModal={()=>{setSkill(null)}}>
                <div>
                    <h6>Name</h6>
                    <h2 className="skill-name">{skill.name.replaceAll("-"," ")}</h2>
                </div>
                <div>
                    <h6>Description</h6>
                    <p>{skill.description}</p>
                </div>
            </Modal>}

            <div>
                <h4>#{getFullPokedexNumber(selectedPokemone)}</h4>
                <h2>{name}</h2>
                {/* <h2>{types[1]?.type?.name}</h2> */}
            </div>

            <div className="type-container">
                {types && types?.map((typeObj, typeIndex) => {
                        <TypeCard key={typeIndex} type={typeObj?.type?.name} />
                })}
            </div>

            <img className="default-img" src={'/pokemon/' + getFullPokedexNumber(selectedPokemone) + ".png"} alt={`${name}-large-img`} />

            <div className="img-container">
                {imgList.map((spriteUel, spriteIndex) => {
                    const imgUrl = sprites[spriteUel]
                    return (
                        <img key={spriteIndex} src={imgUrl} alt={`${name}-img-${spriteUel}`} />
                    )
                })}
            </div>

            <h3>Stats</h3>
            <div className="stats-card">
                {stats && stats?.map((statObj, statIndex) => {
                    const { stat, base_stat } = statObj
                    return (
                        <div key={statIndex} className="stat-item">
                            <p>{stat?.name.replaceAll("-", " ")}</p>
                            <h4>{base_stat}</h4>
                        </div>
                    )
                })}
            </div>

            <h3>Moves</h3>
            <div className="pokemon-move-grid">
                {moves &&  moves?.map((MovesObj, MovesIndex) => {
                    // const { move, version_group_details } = MovesObj
                    return (
                        <button className="pokemon-move" key={MovesIndex}
                        onClick={()=>{
                            fetchMoveData(MovesObj?.move?.name,
                                MovesObj?.move?.url
                            )
                        }}>
                            <p>{MovesObj?.move.name.replaceAll("-"," ")}</p>
                        </button>
                        //  <div key={MovesIndex}>
                        //     <p>{move?.name}</p>
                        //     <p>{version_group_details[0]?.move_learn_method?.name}</p>
                        //     <p>{version_group_details[1]?.version_group?.name}</p>
                        //  </div>
                    )
                })}
            </div>
        </div>
    )
}