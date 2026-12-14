import React, { useEffect, useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'

const App = () => {

  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [search,setSearch] =  useState("")

  useEffect(() => {

    fetch("https://dummyjson.com/products")
      .then((res) => {
        return res.json()
      })
      .then((data) => {
        setProducts(data.products)
      })
      .catch((error) => {
        console.log(error)
      })

  }, [])

  function addToCart(product) {
    setCart([...cart, product])
  }
const filteredVideos = products.filter((product)=>{
  return product.title.toLowerCase().includes(search.toLowerCase())
})

  return (
    <div>

      <Navbar  setSearch =  {setSearch}/>


      {/* Products */}
      <div className="products-container">

        {filteredVideos.map((product) => (

          <div className="product-card" key={product.id}>

            <p className="product-id">ID: {product.id}</p>

            <h2>{product.title}</h2>

            <img
              src={product.thumbnail}
              alt={product.title}
            />

            <p className="price">₹{product.price}</p>

            <button onClick={() => addToCart(product)}>Add to Cart</button>

          </div>

        ))}

      </div>

      <h1>CART</h1>

      {cart.map((item) => (
        <div className="product-card" key={item.id}>

          <p className="product-id">ID: {item.id}</p>

          <h2>{item.title}</h2>

          <img
            src={item.thumbnail}
            alt={item.title}
            height={300}
            width={300}
          />

          <p className="price">₹{item.price}</p>

          <button>Remove from Cart</button>

        </div>
      ))}

    </div>
  )
}

export default App
// Step 1 : Create usestate of cart cart is used to store cart items and setCart is used to update the state 
// of cart
// Step 2 : function addToCart  we need to recieve the product as parameter
// Step 3 : To update the state of the cart we use setCart
//step 5 : Spread operator is used to store old cart items plus new cart items
// step 6 : To dispaly the cart items we use map to the cart