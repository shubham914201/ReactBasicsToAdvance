// import CartContext from "./CartContext"
// import Cart from "./components/nav/Cart"
// import Navbar from "./components/nav/Navbar"


// const App = () => {
//   let products = [{
//     id:1,
//     item:"oppo",
//     price:10000
//   },{
    
//     id:2,
//     item:"oppo",
//     price:10000
  
//   }]
//   return (
//     <div>
//       <CartContext.Provider value={products}>

     
//       <Navbar />
//       {products.map((product)=>(
//         <div >
//           <h1>{product.item}</h1>
//           <p>{product.price}</p>
//         </div>
//       ))}
//       <Cart />
//        </CartContext.Provider>
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'
import Child from './Child'

const App = () => {
 const [value,setValue] =   useState(0)
 console.log('App rendered');
 

 function inc(){
  setValue(value+1)
 }
  return (
    <div>
      <h1>value {value}</h1> 
      <button onClick={inc}>inc</button>
      <Child />
    </div>
  )
}

export default App