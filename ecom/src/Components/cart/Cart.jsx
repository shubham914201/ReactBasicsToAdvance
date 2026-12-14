const Cart = ({cart}) => {
  return (
    <div>
        {cart.map((item)=>{
            return (
                    <div className="product-card" key={item.id}>

              <span className="product-id">
                Product ID: {item.id}
              </span>

              <img
                src={item.thumbnail}
                alt={item.title}
                className="product-image"
              />

              <h3 className="product-title">
                {item.title}
              </h3>

              <p className="product-description">
                {item.description}
              </p>

              <p className="product-rating">
                ⭐ {item.rating}
              </p>

              <h2 className="product-price">
                ₹{item.price}
              </h2>
             </div>
            )
        })}
    </div>
  )
}

export default Cart