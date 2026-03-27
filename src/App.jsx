import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Header from './Header'
import LoginPage from './LoginPage'
import MainPage from './MainPage'
import {useCookies} from "react-cookie"
import './App.css'
function App() {
  const [cookies, setCookie] = useCookies(['user', "basketItems"]) 
    if (!cookies.basketItems){
      setCookie("basketItems",[],{path:"/"})
    }
    function AddToBasket(id){
      setCookie("basketItems", [...cookies.basketItems, id])
    }
  return (
    <>
      <Header/>
        {cookies.user ? <MainPage atb={AddToBasket} ItemsInBasket={cookies.basketItems} /> : <LoginPage/>}
    </>
  )
}

export default App
