import { useContext } from "react"
import CartContext from "../../CartContext"


const Navbar = () => {
  const cart =  useContext(CartContext)
  return (
    <div>
      <h1>Nav</h1>
      <input type="text" />
      <h1>cart {cart.length}</h1>
    </div>
  )
}

export default Navbar