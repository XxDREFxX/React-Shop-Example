import { Link } from "react-router-dom"
import ph from "./placeholder.png"
function Offer(props, addBasketCallback, inBasket){
    const [title, desc, price, thumbnail, id] = [props.title, props.desc, props.price, props.thumbnail, props.id]
    return (
        <div className="OfferBox">
            <img className="placeholder" src={!thumbnail ? ph : require("./"+thumbnail)} alt="placeholder"/>
            <h3 className="myfont">{title}</h3>
            <p className="myfont">{desc}</p>
            <div className="OfferBoxPricetag">
                <div className="redtext">{price}$</div>
                <Link to={inBasket ? "/basket" : "/"}>
                 <button onClick={() => {if(!inBasket) {addBasketCallback(id)}}} >{inBasket  ? "Zobacz w koszyku" : "Dodaj do koszyka"}</button>
                </Link>
            </div>
        </div>
    )
}

export default Offer