import ph from "./placeholder.png"

function BasketItem(props, removeItem){
    const [title, price, thumbnail, id] = [props.title, props.price, props.thumbnail, props.id]

    return (
        <div className="BasketItemRow">
            <img className="thumbnail" src={!thumbnail ? ph : require("./"+thumbnail)} alt="placeholder"/>
            <h3 className="myfont">{title}</h3>
            <div className="redtext">{price}$</div>
            <button onClick={() => removeItem(id)}>Usuń z koszyka</button>
        </div>
    )

}
export default BasketItem