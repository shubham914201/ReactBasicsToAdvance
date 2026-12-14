import { useContext } from "react"
import CartContext from "../../CartContext"


const Cart = () => {
   const cart =  useContext(CartContext)
  return (
    <div>Cart items
        {cart.map((item)=>(
            <div>
                <h1>{item.item}</h1>
                <p>{item.price}</p>
            </div>
        ))}
    </div>
  )
}

export default Cart