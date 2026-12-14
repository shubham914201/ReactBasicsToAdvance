import { useState } from 'react'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Cart from './Cart'
import './Home.css'
const Home = () => {
    
    const [products, setProducts]=useState([])
    const [search, setSearch]=useState("")
    const [cart, setCart]=useState([])
    useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then((res)=>{
        return res.json()
    })
    .then((data)=>{
          setProducts(data.products)
    })
    .catch((err)=>{
        console.log(err);
        
    })
},[])

    const filteredProducts=products.filter((product)=>{
        return product.title.toLowerCase().includes(search.toLowerCase());
    })

    function addToCart(product){
        setCart([...cart, product])
    }
  return (
    <div className='A1'>
        <Navbar setSearch={setSearch}/>
         {filteredProducts.map((product)=>
        (
             <div key={product.id}>
                <h3>{product.id}</h3>
                <img src={product.images} height={150} width={150} alt={product.title} />
                <h3>{product.title}</h3>
                <div className="B1">
                <h3 className='C1'>{product.description}</h3>
                <h3>{product.category}</h3>
                <h3>{product.price}</h3>
                 
                <button onClick={()=>{addToCart(product)}}>Add To Cart</button>
                </div>
             </div>
        ))}

        <Cart cart={cart}/>
    </div>
  )
}

export default Home