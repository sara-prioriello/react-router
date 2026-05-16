import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ChiSiamo from './pages/ChiSiamo'
import HomePage from './pages/HomePage'
import Prodotti from './pages/Prodotti'
import DefaultFunction from './layouts/DefaultLayout'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultFunction></DefaultFunction>}>
            <Route path="/" element={<HomePage></HomePage>}></Route>
            <Route path="/ChiSiamo" element={<ChiSiamo></ChiSiamo>}></Route>
            <Route path="/Prodotti" element={<Prodotti></Prodotti>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
