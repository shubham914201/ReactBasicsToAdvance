
import { Link } from 'react-router-dom'
const Navbar = ({setSearch}) => {
  return (
    <div>
        <h1>ShopSphere</h1>
        <input type="text" placeholder='search product' onChange={(e)=>{setSearch(e.target.value)}}/>
    
    
      <Link to="/">Home</Link>

      <Link to="/cart">
        Cart
      </Link>
    </div>
  )
}

export default Navbar