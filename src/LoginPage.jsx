import React from 'react'
import accounts from "./accounts.json"
import { Navigate } from 'react-router-dom'
import { useCookies } from 'react-cookie'
import './App.css'
function LoginPage() {
    const [cookies, setCookie] = useCookies(['user'])
    const [username, setUsername] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [userError, setUserError] = React.useState("")
    const [passError, setPassError] = React.useState("")
    const onsubmit = function(){
        var user = accounts[username]
        if (!user) {setUserError("Użytkownik nie istnieje"); setPassError(""); return}
        var pass = user.password
        if (password !== pass) {setPassError("Podano złe hasło"); setUserError(""); return}
        setPassError(""); setUserError("")
        setCookie("user", username, {path: "/"})
    }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <label className="text-2xl font-bold mb-6 text-center text-black">
          Zaloguj się
        </label>

        <div className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm mb-1">Nazwa użytkownika</label>
            <input
              type="text"
              name="name"
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Wpisz nazwę użytkownika"
              required
            />
            <label className='text-red-600 text-sm'>
             {userError}
             </label>
          </div>
          
          {/* Hasło */}
          <div>
            <label className="block text-sm mb-1">Hasło</label>
            <input
              type="password"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Wpisz hasło"
              required
            />
             <label className='text-red-600 text-sm'>
            {passError}
          </label>
          </div>
         
          {/* Przycisk */}
          <button
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            onClick={onsubmit}
          >
            Zaloguj się
          </button>
        </div>

       
      </div>
    </div>
    </>
  )
}

export default LoginPage
