import { useCookies } from "react-cookie"
import Header from "./Header"
import offers from "./offers.json"
import BasketItem from "./BasketItem"
import LoginPage from "./LoginPage"
import { Link } from "react-router-dom"
function Basket(){
    const [cookies, setCookie] = useCookies(['user', "basketItems"])
    const removeItem = (id) => {
        let arr = cookies.basketItems
        let index = arr.indexOf(id)
        if (index === -1) {alert("nie udało się usunąć z koszyka"); return}
        arr.splice(index,1)
        setCookie("basketItems",arr,{path: "/"})
    }
    var totalPrice = 0
    return(
        <div>
            <Header/>
            {!cookies.user ? <LoginPage/> : (
                <div id="BasketPage">
                    <div id="BasketItemsSection">
                        {cookies.basketItems.map((item) => {
                            let of = offers[item]
                            totalPrice += of.price
                            totalPrice = Math.floor(totalPrice*100)/100
                            return BasketItem(of, removeItem)
                        })}
                    </div>
                    <div id="BasketSummary">
                        {totalPrice === 0 ? (<p style={{color: "red", fontSize: "40px"}}>Brak produktów w koszyku</p>) : (<div> 
                        <p style={{fontSize: "30px", color: "white"}}>Całkowity koszt wynosi</p>
                        <i style={{fontSize: "60px", color: "red"}}>{totalPrice}$</i> <br/>
                        <button onClick={() => alert("Zapłacono "+totalPrice+"$")}>Zapłać</button> <br/>
                        </div>)}
                        <Link to="/">
                            <b style={{fontSize: "35px"}}>Powrót do strony głównej</b>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Basket