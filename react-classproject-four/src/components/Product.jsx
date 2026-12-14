import './Product.css';
const Product = (props) => {
  return (
    <div className='B'>
     <img className="A" src={props.image} alt="phone image" />
     <h1 className='C'  >{props.item}</h1>
     <p>{props.price}</p>
    </div>
  )
}

export default Product