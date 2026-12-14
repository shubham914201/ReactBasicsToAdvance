import { useContext } from "react"
import CartContext from "./CartContext"

const Cart = () => {

      const cart= useContext(CartContext)
  return (
    <div>
        <h1>cart details</h1>
        {cart.map((item)=>{
            return (
                <div>
                    <h3>Cart {cart.length}</h3>
                    <h3>{item.id}</h3>
                    <h3>{item.item}</h3>
                    <h3>{item.price}</h3>
                    <h3>{item.category}</h3>
                    <img src={item.image} alt={item.item} />
                </div>
            )
        })}
    </div>
  )
}

export default Cart