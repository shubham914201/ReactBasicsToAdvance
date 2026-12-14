import { useState } from 'react'
import Cart from "./Cart";
import Navbar from './Navbar';
import CartContext from './CartContext';
const Home = () => {
   
   const products = [
  {
    id: 1,
    item: "iPhone 15",
    price: 65000,
    category: "Electronics",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 2,
    item: "Samsung Galaxy S24",
    price: 55000,
    category: "Electronics",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 3,
    item: "Nike Air Max",
    price: 4500,
    category: "Footwear",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 4,
    item: "Adidas Running Shoes",
    price: 3500,
    category: "Footwear",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 5,
    item: "Men's Casual Shirt",
    price: 1200,
    category: "Clothing",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 6,
    item: "Women's Denim Jacket",
    price: 2200,
    category: "Clothing",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 7,
    item: "Sony Headphones",
    price: 3500,
    category: "Electronics",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 8,
    item: "Apple Watch",
    price: 25000,
    category: "Accessories",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 9,
    item: "Leather Wallet",
    price: 800,
    category: "Accessories",
    image: "https://dummyjson.com/image/200x200"
  },
  {
    id: 10,
    item: "Travel Backpack",
    price: 1800,
    category: "Bags",
    image: "https://dummyjson.com/image/200x200"
  }
];

const [cart, setCart]=useState([])

function addToCart(product){
   setCart([...cart, product])
}
  return (
    <div>
      <CartContext.Provider value={cart}>
        <Navbar/>
        {products.map((product)=>{
            return (
                <div key={product.id}>
                    <h3>{product.id}</h3>
                    <h3>{product.item}</h3>
                    <h3>{product.price}</h3>
                    <h3>{product.category}</h3>
                    <img src={product.image} alt={product.item} />
                    <button onClick={()=>{addToCart(product)}}>Add To Cart</button>
                </div>
            )
        })}

        <Cart></Cart>

        </CartContext.Provider>
    </div>
  )
}

export default Home

// context api is the react hook which is used to share the data to the multiple component