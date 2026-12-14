import { useEffect, useState } from "react"
import Navbar from "./Navbar"
import './Home.css'
import Favourite from "./Favourite"
const Home = () => {

    const[products, setProducts]=useState([])
    const[search, setSearch]=useState("")
    const[fav, setFav]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((res)=>{
            return res.json()
        })
        .then((data)=>{
            setProducts(data.products)
        })
    },[])

  const filterProducts=products.filter((product)=>{
      return product.title.toLowerCase().includes(search.toLowerCase());
  })

  function addToFav(product){
         setFav([...fav,product])
  }
  return (
    <div className="B">
        <Navbar setSearch={setSearch}/>
        <div className="D">
        {filterProducts.map((product)=>{
            return (
                <div key={product.id} className="C">
                  <h3>{product.id}</h3>
                  <img src={product.thumbnail} height={100} width={100}/>
                  <h3>{product.title}</h3>
                  <h3>{product.description}</h3>
                  <h3>{product.price}</h3>
                  <h3>{product.rating}</h3>
                  <button onClick={()=>addToFav(product)}>AddToFav</button>
                </div>
            )
        })}

        <Favourite fav={fav}></Favourite>
        </div>
    </div>
  )
}

export default Home