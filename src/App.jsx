import { useState } from 'react'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import Zelda from './paginas/Zelda'
import Inicio from './componentes/Inicio'
import NintnedoSwitch2 from './paginas/NintendoSwitch2'
import SobreNintendo from './paginas/SobreNintendo'

function App() {


  return (
    <>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={<Inicio/>}/>
          <Route path="/paginas/SobreNintendo" element={<SobreNintendo/>}/>
          <Route path="/paginas/Zelda" element={<Zelda/>}/>
          <Route path="/paginas/NintendoSwitch2" element={<NintnedoSwitch2/>}/>
        </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
