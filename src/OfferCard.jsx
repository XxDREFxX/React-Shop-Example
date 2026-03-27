import { Link } from "react-router-dom";
function OfferCard({offer, addBasketCallback, inBasket}) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col">
      <img
        src={`https://picsum.photos/300/200?random=${offer.id}`}
        alt={offer.title}
        className="rounded-xl mb-3 object-cover h-40 w-full"
      />

      <h3 className="text-lg font-semibold text-gray-800">
        {offer.title}
      </h3>

      <p className="text-gray-500 text-sm mb-2">{offer.desc}</p>

      <div className="mt-auto flex items-center justify-between">
        <span className="text-xl font-bold text-black">
          {offer.price.toFixed(2)} zł
        </span>
        <Link to={inBasket ? "/basket" : "/"}>
            <button className="bg-black text-white px-3 py-2 rounded-xl hover:bg-gray-800 transition"
            onClick={() => {if(!inBasket) {addBasketCallback(offer.id)}}}>
            {inBasket  ? "Zobacz w koszyku" : "Dodaj do koszyka"}
            </button>
        </Link>
      </div>
    </div>
  );
}

export default OfferCard