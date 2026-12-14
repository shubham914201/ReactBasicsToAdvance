import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])
  const [search, setSearch]=useState("");
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
  }, [])

  const filteredProducts= products.filter((product)=>{
    return product.title.toLowerCase().includes(search.toLowerCase);
  })

  function addToCart(product) {
    setCart([...cart, product])
  }

  return (
    <div className='A'>
      <Navbar setSearch={setSearch}/>
        {filteredProducts.map((product)=>{
          return (
            <div>
           <h3>{ product.id}</h3>
           <h3>{product.thumbnail}</h3>
           <h3>{product.title}</h3>
           <h3>{product.price}</h3>
            <h1>Add to cart</h1>
           <button onClick={()=>addToCart(product)}>Add to cart</button>
            </div>
          )
        })}
         
      {cart.map((item)=>{
        return (
          <div>
            <h3>{item.id}</h3>
           <h3>{item.thumbnail}</h3>
           <h3>{item.title}</h3>
           <h3>{item.price}</h3>
            
          </div>
        )
      })}
        
    </div>
  )
}

export default App
