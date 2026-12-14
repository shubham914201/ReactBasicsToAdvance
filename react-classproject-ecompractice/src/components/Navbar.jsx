import CartContext from "./CartContext"
import { useContext } from "react"

const Navbar = () => {
  const cart=useContext(CartContext)
  return (
    <div>
        <h1>My Shop</h1>
        <input type="text" placeholder='search product'/>
        <h1>{cart.length}</h1>
    </div>
  )
}

export default Navbar