
import { BrowserRouter, Routes, Route } from "react-router";
import { useState } from 'react'
import { Container, Row, Col } from "react-bootstrap";
import Inicio from './components/pages/inicio'
import Menu from './components/shared/Menu'
import Footer from './components/shared/Footer'
import './App.css'

function App() {

  return (
    <>
    <Menu></Menu>
    <Inicio></Inicio>
    <Footer></Footer>
    </>
  )
}

export default App
