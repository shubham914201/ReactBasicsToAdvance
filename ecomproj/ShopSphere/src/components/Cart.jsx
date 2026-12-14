import './Cart.css'
const Cart = ({cart}) => {
  return (
    <div className="A">
        {cart.map((item)=>{
           return( <div key={item.id}>
               <h3>{item.id}</h3>
                <img src={item.images} height={50} width={50} alt={item.title} />
                <h3>{item.title}</h3>
                <div className="B">
                <h3 className="C">{item.description}</h3>
                <h3>{item.category}</h3>
                <h3>{item.price}</h3> 
                </div>
            </div>
           )
        })}
    </div>
  )
}

export default Cart