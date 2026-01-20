import { useState } from "react"
import {first151Pokemon , getFullPokedexNumber} from "../utils"

export default function SideNav(props) {

        const {selectedPokemone, setSelectedPokemone ,handleCloseMenu ,showSideMenu} = props

        const[ searchValue,setSearchValue]=useState("")

        const filteredpokemon = first151Pokemon.filter((ele,eleIndex)=>{
            //if full pokedex number includes the current search value, return true
            if((getFullPokedexNumber(eleIndex)).includes(searchValue)){return true}
            
            // if the pokemon name includes the current search value , return true
            if (ele.toLowerCase().includes(searchValue.toLowerCase())) {return true}
            
            // otherwise , exclude value from the arry
            return false
        })  
        
        return(
            <nav className={" " + (!showSideMenu ? "open":" ")}>

        <div onClick={handleCloseMenu} className={"header" + (!showSideMenu ? "open":" ")}>
        <button className="open-nav-button">
            <i className="fa-solid fa-arrow-left-long"></i>
        </button>
        <h1 className="text-gradient">Pokédex</h1>
        </div>

        <input placeholder="E.g. 001 or Bulba... " value={searchValue} onChange={(e)=>{
            setSearchValue(e.target.value)
        }}/>
        
          {filteredpokemon.map((pokemon,pokemonIndex)=>{
        const truepokedexNumber = first151Pokemon.indexOf(pokemon)
            return(
                <button onClick={()=>{
                    setSelectedPokemone(truepokedexNumber)
                    handleCloseMenu()
                }} key={pokemonIndex} className={"nav-card " + 
                    (pokemonIndex === selectedPokemone ? "nav-card-selected" :" ")
                }>
                    <p>{getFullPokedexNumber(truepokedexNumber)}</p>
                    <p>{pokemon}</p>
                </button>
            )
          })}  
        </nav>
    )
}