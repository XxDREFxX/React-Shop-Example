import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CookiesProvider } from 'react-cookie';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import './index.css'
import App from './App.jsx'
import Basket from './Basket.jsx'

const router = createBrowserRouter([
  {path:"/", element: <App/>},
  {path:"/basket", element: <Basket/>}
])
createRoot(document.getElementById('root')).render(
   <CookiesProvider>
    <StrictMode>
      <RouterProvider router={router}/>
    </StrictMode>
  </CookiesProvider>
)
