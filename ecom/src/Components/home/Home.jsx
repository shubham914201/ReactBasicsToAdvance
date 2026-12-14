import { useState, useEffect } from 'react'
import Navbar from '../navbar/Navbar'
import './Home.css'
import Cart from '../cart/Cart'
import { useContext } from 'react'
const Home = () => {

  const [products, setProducts] = useState([])
  const [search,setSearch]=useState("");
  const [cart,setCart]=useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products)
      })
  }, [])
     function addToCart(product){
           setCart([...cart,product])
     }
  const filteredProducts=products.filter((product)=>(
      product.title.toLowerCase().includes(search.toLowerCase())
  ))

  return (
    <div className="home">
         <CartContext.Provider
      <Navbar setSearch={setSearch}/>

      <h2 className="section-title">Today's Deals</h2>

      <div className="product-container">
         
         {filteredProducts.length ==0 ?<h1>No product found</h1>:
            filteredProducts.map((product) => {
          return (
            <div className="product-card" key={product.id}>

              <span className="product-id">
                Product ID: {product.id}
              </span>

              <img
                src={product.thumbnail}
                alt={product.title}
                className="product-image"
              />

              <h3 className="product-title">
                {product.title}
              </h3>

              <p className="product-description">
                {product.description}
              </p>

              <p className="product-rating">
                ⭐ {product.rating}
              </p>

              <h2 className="product-price">
                ₹{product.price}
              </h2>

              <button className="cart-button" onClick={()=>{addToCart(product)}}>
                Add to Cart
              </button>

            </div>
          )
        })
         }
           <Cart cart={cart}></Cart>
      </div>

    </div>
  )
}

export default Home