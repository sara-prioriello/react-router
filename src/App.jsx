import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ChiSiamo from './pages/ChiSiamo'
import HomePage from './pages/HomePage'
import Prodotti from './pages/Prodotti'
import DefaultFunction from './layouts/DefaultLayout'
import SingleProduct from './pages/SingleProduct'
import { CountProvider } from './contexts/countContext'
import { BudgetProvider } from './contexts/Budgetcontext'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CountProvider>
        <BudgetProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<DefaultFunction />}>
                <Route path="/" element={<HomePage />}></Route>
                <Route path="/ChiSiamo" element={<ChiSiamo />}></Route>


                <Route path="/Prodotti" element={<Prodotti />}></Route>
                <Route path='/products/:id' element={<SingleProduct />}></Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </BudgetProvider>
      </CountProvider>


    </>
  )
}

export default App
