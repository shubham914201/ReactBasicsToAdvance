import './Grocery.css'
const Grocery = (props) => {
  return (
    <div className='G1'>
        <h5>{props.item}</h5>
        <img src={props.image} alt="" />
    </div>
  )
}

export default Grocery