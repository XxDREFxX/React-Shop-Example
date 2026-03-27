import OfferCard from "./OfferCard"
import offers from "./offers.json"
import { useState } from "react";
function Sort(rows, SortChoice){
    const newList = new Array(rows.length)
    const TempTable = new Array(rows.length)
    switch(SortChoice){
        case "title_asc":
            for (let i = 0; i < rows.length; i++){
                TempTable[i] = rows[i].title
            }
            for(let i = 0; i < rows.length; i++){
                let word = TempTable[0]
                let offerId = 0
                for(let j = 1; j < rows.length; j++){
                    let title = TempTable[j]
                    let sumWord = 0
                    let sumTitle = 0
                    let letterCounter = 0
                    while (sumWord === sumTitle){
                        sumWord += word.charCodeAt(letterCounter)
                        sumTitle += title.charCodeAt(letterCounter)
                        letterCounter += 1
                    }
                    if (sumTitle < sumWord) {word = title; offerId = j}
                }
                newList[i] = rows[offerId]
                TempTable[offerId] = "zzzzzzzzzzzzz"
            }
            break;
        case "title_desc":
            for (let i = 0; i < rows.length; i++){
                TempTable[i] = rows[i].title
            }
            for(let i = 0; i < rows.length; i++){
                let word = TempTable[0]
                let offerId = 0
                for(let j = 1; j < rows.length; j++){
                    let title = TempTable[j]
                    let sumWord = 0
                    let sumTitle = 0
                    let letterCounter = 0
                    while (sumWord === sumTitle){
                        sumWord += word.charCodeAt(letterCounter)
                        sumTitle += title.charCodeAt(letterCounter)
                        letterCounter += 1
                    }
                    if (sumTitle > sumWord) {word = title; offerId = j}
                }
                newList[i] = rows[offerId]
                TempTable[offerId] = "AAAAAAAAAAAA"
            }
            break;
        case "price_asc":
            for (let i = 0; i < rows.length; i++){
                TempTable[i] = Number(rows[i].price.toString())
            }
            for(let i = 0; i < rows.length; i++){
                let min = TempTable[0]
                let offerId = 0
                for(let j = 1; j < rows.length; j++){
                    let price = TempTable[j]
                    if (price < min){min = price; offerId = j}
                }
                newList[i] = rows[offerId]
                TempTable[offerId] = 999999999
            }
            break;
        case "price_desc":
            for (let i = 0; i < rows.length; i++){
                TempTable[i] = Number(rows[i].price.toString())
            }
            for(let i = 0; i < rows.length; i++){
                let max = TempTable[0]
                let offerId = 0
                for(let j = 1; j < rows.length; j++){
                    let price = TempTable[j]
                    if (price > max){max = price; offerId = j}
                }
                newList[i] = rows[offerId]
                TempTable[offerId] = 0
            }
            break;
        default:
            return rows
    }
    return newList
}

function Filter(rows,search,minPrice,maxPrice){
    let newList = []
    for(let i = 0; i < rows.length; i++){
        let title = rows[i].title.toLowerCase()
        let value = search.toLowerCase()
        let price = rows[i].price
        if ((title.includes(search)) && 
            (Math.min(Math.max(price,minPrice || 0),maxPrice || 999999999) == price)){
                newList.push(rows[i])
            }
    }
    return newList
}

function MainPage({atb, ItemsInBasket}){
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");

  const filteredOffers = Sort(Filter(offers,search,minPrice,maxPrice),sort)
    return (
       <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-2xl font-bold mb-6 text-white">Oferty</div>
        <div className="bg-white p-4 rounded-2xl shadow-md mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
            type="text"
            placeholder="Szukaj po nazwie..."
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl px-3 py-2 w-full"
            />

            <input
            type="number"
            placeholder="Cena min"
            onChange={(e) => setMinPrice(e.target.value)}
            className="border rounded-xl px-3 py-2 w-full"
            />

            <input
            type="number"
            placeholder="Cena max"
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border rounded-xl px-3 py-2 w-full"
            />

            <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-xl px-3 py-2 w-full"
            >
            <option value="default">Sortowanie</option>
            <option value="price_asc">Cena rosnąco</option>
            <option value="price_desc">Cena malejąco</option>
            <option value="title_asc">Nazwa A-Z</option>
            <option value="title_desc">Nazwa Z-A</option>
            </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredOffers.map((offer) => (
            <OfferCard offer={offer} addBasketCallback={atb} inBasket={ItemsInBasket.includes(offer.id)} />
            ))}
        </div>
    </div>
    )
}
export default MainPage