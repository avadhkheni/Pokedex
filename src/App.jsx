import  Header  from "./components/Header"
import  PokeCard  from "./components/PokeCard"
import  SideNav  from "./components/SideNav"
import { useState } from "react"
import { SpeedInsights } from "@vercel/speed-insights/react"

function App() {

  const [selectedPokemone,setSelectedPokemone] = useState(0)
  const [showSideMenu,setShowSideMenu] = useState(true)

  function handleToggleMenu() {
    setShowSideMenu(!showSideMenu)
  }

  function handleCloseMenu() {
    setShowSideMenu(true)
  }
  return (
    <>
      <Header
       handleToggleMenu={handleToggleMenu} 
      //  setShowSideMenu={setShowSideMenu} 
       showSideMenu={showSideMenu}/>  {/* header is going to be start of the navigathion system for mobile device size */}
      <SideNav 
        selectedPokemone={selectedPokemone} 
        setSelectedPokemone={setSelectedPokemone} 
        handleCloseMenu={handleCloseMenu} 
        showSideMenu={showSideMenu}
      /> {/* primary navigathion method on larger device size */}
      <PokeCard selectedPokemone={selectedPokemone}/>  
      <SpeedInsights />
    </>
  )
}

export default App
