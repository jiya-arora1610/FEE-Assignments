import React, { Suspense, useState } from 'react';
import { lazy } from 'react';
const Home = lazy(()=>import("./Home"))
const Cart = lazy(()=>import("./Cart"))
const Admin = lazy(()=>import("./Admin"))
// dynamic imports thru lazy function
// import Home from './Home'
// import Cart from './Cart'
// import Admin from './Admin'


const App = () => {
  const [page, setPage] = useState("Home")

  return (
    <>
      <h1>My Application</h1>
      <button onClick={() => setPage("Home")}>Home</button>
      <button onClick={() => setPage("Cart")}>Cart</button>
      <button onClick={() => setPage("Admin")}>Admin</button>

      {/* Conditional Rendering */}
      {/* Originally all files are being downloaded onto the browser storage even if they are not needed, this is inefficient in case of larger code files in large numbers if we try to download them at the initial load. We would rather prefer only loading of those files as required. better for user experience */}
      {/* LAazy loading concept incoming */}
      <Suspense fallback={<h1>Loading...</h1>}>
        {/* what to show in place in the meantime when inital code is loading, thru fallback and the content inside that */}

        {page==="Home" && <Home/>}
        {page==="Cart" && <Cart/>}
        {page==="Admin" && <Admin/>}

        {/* next, code splitting is used to keep the loading code also very lightweight so lazy loading can be done in an organised manner*/}
      </Suspense>
    </>
  )
}

export default App