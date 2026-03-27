import { Link } from "react-router-dom"
import Header from "./Header"
import LoginPage from "./LoginPage"
import offers from "./offers.json"
import { useCookies } from "react-cookie"
function Basket(){
    const [cookies, setCookie] = useCookies(['user', "basketItems"])
     const removeItem = (id) => {
        let arr = cookies.basketItems
        let index = arr.indexOf(id)
        if (index === -1) {alert("nie udało się usunąć z koszyka"); return}
        arr.splice(index,1)
        setCookie("basketItems",arr,{path: "/"})
    }
    const basketItems = []
    let totalPrice = 0
    for(let i = 0; i < cookies.basketItems.length;i++){
        let of = offers[cookies.basketItems[i]]
        basketItems.push(of)
        totalPrice += of.price
    }
    return (
        <>
        <Header/>
            {!cookies.user ? <LoginPage/> : (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Lista produktów */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold mb-4">Koszyk</h2>

        {basketItems.map((item) => (
            
          <div
            key={item.id}
            className="flex items-center bg-white rounded-2xl shadow-md p-4 gap-4"
          >
            <img
              src={`https://picsum.photos/100/100?random=${item.id}`}
              alt={item.title}
              className="w-20 h-20 object-cover rounded-xl"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-500">{item.price.toFixed(2)} zł</p>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className="bg-red-500 text-white px-3 py-2 rounded-xl hover:bg-red-600 transition"
            >
              Usuń
            </button>
          </div>
        ))}

        {basketItems.length === 0 && (
          <p className="text-gray-500">Koszyk jest pusty</p>
        )}
      </div>

      {/* Podsumowanie */}
      
      <div className="bg-white rounded-2xl shadow-md p-6 h-fit">
        {basketItems.length === 0 ? (<div/>) : (<div>
        <h3 className="text-xl font-bold mb-4">Podsumowanie</h3>

        <div className="flex justify-between mb-4">
          <span>Łącznie:</span>
          <span className="font-bold">
            {totalPrice.toFixed(2)} zł
          </span>
        </div>

        <button className="w-full bg-black text-white py-2 rounded-xl mb-3 hover:bg-gray-800 transition"
                onClick={() => alert("Zapłacono "+totalPrice+" zł")}>
          Zapłać
        </button>
        </div>)}
        <Link to={"/"}>
            <button
            onClick={() => (window.location.href = "/")}
            className="w-full border py-2 rounded-xl hover:bg-gray-100 transition"
            >
            Wróć do sklepu
            </button>
        </Link>
      </div>
    </div>
            )}
         </>
    )
}
export default Basket