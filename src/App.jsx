
import { BrowserRouter, Routes, Route } from "react-router";
import { useState } from 'react'
import { Container, Row, Col } from "react-bootstrap";
import Inicio from './components/pages/inicio'
import Menu from './components/shared/Menu'
import Footer from './components/shared/Footer'
import Error404 from "./components/pages/Error404";
import Planes from "./components/pages/Planes";
import Sedes from "./components/pages/Sedes";
import Swal from "sweetalert2";

import './App.css'
import FormularioSocio from "./components/pages/FormularioSocio";

function App() {

  return (

    <main>
      <BrowserRouter>
        <Menu></Menu>
     
        <Routes>
          <Route path="/" element={<Inicio></Inicio>} />
          <Route path="/planes" element={<Planes></Planes>} />
          <Route path="/planes/socios" element={<FormularioSocio></FormularioSocio>} />
          <Route path="/sedes" element={<Sedes></Sedes>} />
          <Route path="*" element={<Error404></Error404>}></Route>
        </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </main>


  )
}

export default App
