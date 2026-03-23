import { useCookies } from "react-cookie"
import { Link } from "react-router-dom"

function Header(){
     const [cookies] = useCookies(["user"])
    
    return (
        <div id="header">
             <Link to={"/basket"}>
                <h3 id="checkBasket">Zobacz koszyk</h3>
             </Link>
             <div id="headerText">Witamy w sklepie</div>
        
             <div id="witajka">{cookies.user ? "Cześć "+cookies.user : "Zaloguj się najpierw"}</div>
        </div>
    )
}

export default Header