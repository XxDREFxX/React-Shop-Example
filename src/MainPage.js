import React from "react"
import Offer from "./Offer"
import offers from "./offers.json"
function Sort(rows, SortChoice){
    const newList = new Array(rows.length)
    const TempTable = new Array(rows.length)
    switch(SortChoice){
        case "Nazwie A → Z":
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
        case "Nazwie Z → A":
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
        case "Cenie rosnąco":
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
        case "Cenie malejąco":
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
function Filter(rows,options){
    const [filterName, NameValue, filterPrice, minPrice, maxPrice] = [options.filterName, options.NameValue, options.filterPrice, options.minPrice, options.maxPrice]
    let newList = new Array()
    for(let i = 0; i < rows.length; i++){
        let title = rows[i].title.toLowerCase()
        let value = NameValue.toLowerCase()
        let price = rows[i].price
        if (((filterName && title.includes(value)) || !filterName) && 
            ((filterPrice && Math.min(Math.max(price,minPrice || 0),maxPrice || 999999999) === price) || !filterPrice)){
                newList.push(rows[i])
            }
    }
    return newList
}
function MainPage({atb, ItemsInBasket}){
    const [sortChoice, setSortChoice] = React.useState("---")
    const [filters, setFilters] = React.useState({filterName: false, NameValue: "", filterPrice: false, minPrice: 0, maxPrice: null})
    var offersPerRow = 4
    var FilteredOffers = Sort(Filter(offers,filters),sortChoice)
    let rows = () => {  
        var emptyList = []
        for(var i = 0; i < 1+Math.floor(FilteredOffers.length/offersPerRow); i++){
            emptyList.push({})
        }
        return emptyList
    }
    rows = rows()
    function HandleFilterInput(e){
        switch(e.target.id){
            case "textfilter":
                setFilters((prevstate) => (
                    {...prevstate, ["NameValue"]: e.target.value}
                ))
                break;
            case "cenamin":
                setFilters((prevstate) => (
                    {...prevstate, ["minPrice"]: e.target.value}
                ))
                break;
            case "cenamax":
                 setFilters((prevstate) => (
                    {...prevstate, ["maxPrice"]: e.target.value}
                ))
                break;
            case "nazwa":
                setFilters((prevstate) => (
                    {...prevstate, ["filterName"]: e.target.checked, ["NameValue"]: ""}
                ))
                break;
            case "cena":
                setFilters((prevstate) => (
                    {...prevstate, ["filterPrice"]: e.target.checked, ["minPrice"]: 0, ["maxPrice"]: null}
                ))
                break;
        }
    }
    var currentRow = -1
    return(
        <div>
            <div id="tytul">
                <h1>O to nasze oferty:</h1>
                <div id="filter">
                    <i>Filtruj:</i>
                    <div>
                        <i><label for="nazwa">Nazwę</label></i> <input id="nazwa" type="checkbox" onChange={(e) => HandleFilterInput(e)}/> 
                        <br/>
                        <i><label for="cena">Cenę</label></i> <input id="cena" type="checkbox" onChange={(e) => HandleFilterInput(e)}/>
                        
                    </div>
                </div>
                <div>
                    {filters.filterName === true ? (<div>
                            <label for="textfilter">Tekst do filtru</label> <input id="textfilter" onChange={(e) => HandleFilterInput(e)}/>
                        </div>) : (<div/>)}
                    {filters.filterPrice === true ? (<div>
                                <label for="cenamin">Cena minimalna</label> <input id="cenamin" type="number" className="numberbox"  onBlur={(e) => HandleFilterInput(e)}/> 
                                <br/>
                                <label for="cenamax">Cena maksymalna</label> <input id="cenamax" type="number" className="numberbox"  onBlur={(e) => HandleFilterInput(e)}/>
                        </div>) : (<div/>)}
                </div>
                <div id="sort">
                    <i>Sortuj po:</i>
                    <select onChange={(e) => {setSortChoice(e.target.value)}}>
                        <option>---</option>
                        <option>Nazwie A → Z</option>
                        <option>Nazwie Z → A</option>
                        <option>Cenie rosnąco</option>
                        <option>Cenie malejąco</option>
                    </select>
                    <div className="Width300"/>
                </div>
            </div>
            
          {rows.map((_,index) => {
            currentRow+=1
            return (
                <div className="row">
                    {offers.map((_,index) => {
                        if(index+currentRow*offersPerRow > offersPerRow+currentRow*offersPerRow-1) {
                            if(currentRow < rows.length-1 && index < rows.length) {return (<div className="Width300"/> )}
                            else {return}
                        }
                        var of = FilteredOffers[index+currentRow*offersPerRow]                      
                        if (of){
                          return Offer(of, atb, ItemsInBasket.includes(of.id))
                        }
                        else return (<div className="Width300"/>)
                    })}
                </div>
            )
          })}
        </div>
    )
}
export default MainPage