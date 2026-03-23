import MainPage from "./MainPage"
import LoginPage from "./LoginPage"
import Header from "./Header"
import './App.css';
import { useCookies } from "react-cookie";
function App() {
 const [cookies, setCookie] = useCookies(['user', "basketItems"]) // hooki muszą być deklarowane w miejscu powszechnie dostępnym
  if (!cookies.basketItems){
    setCookie("basketItems",[],{path:"/"})
  }
  function AddToBasket(id){
    setCookie("basketItems", [...cookies.basketItems, id])
  }
  return (
      <div>
        <Header/>
        {cookies.user ? <MainPage atb={AddToBasket} ItemsInBasket={cookies.basketItems} /> : <LoginPage/>}
      </div>
  )
}

export default App;

