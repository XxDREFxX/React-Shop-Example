import React from "react"
import accounts from "./accounts.json" with { type: 'json' };
import { useCookies } from "react-cookie";
import { Navigate } from "react-router-dom";
function LoginPage({onLogin}){
    const [cookies, setCookie] = useCookies(['user'])
    const [username, setUsername] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [userError, setUserError] = React.useState("")
    const [passError, setPassError] = React.useState("")
    const onsubmit = function(){
        var user = accounts[username]
        if (!user) {setUserError("Użytkownik nie istnieje"); setPassError(""); return}
        var pass = user.password
        if (password != pass) {setPassError("Podano złe hasło"); setUserError(""); return}
        setPassError(""); setUserError("")
        setCookie("user", username, {path: "/"})
    }
    return (
        <div>
            {cookies.user ? <Navigate to={"/"}/> : (
            <form className="form">
                <h2>Zaloguj się do sklepu</h2>
                <input onChange={(e) => setUsername(e.target.value)}/> Nazwa użytkownika <br/>
                <div className="redtext">{userError}</div> <br/>
                <input onChange={(e) => setPassword(e.target.value)}/> Hasło <br/>
                <div className="redtext">{passError}</div>
                <input type="button" value="zaloguj" onClick={onsubmit}/>
            </form>)}
        </div>
    )
}
export default LoginPage