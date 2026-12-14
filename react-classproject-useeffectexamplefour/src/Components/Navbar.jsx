const Navbar = ({setSearch}) => {
    

    function trackInput(event){
           setSearch(event.target.value);
            
    }
  return (
    <div className="navbar">

      <h1>Sant Shop</h1>

      <div className="search-box">
        <input 
        type="text" 
        placeholder="Search products..."
        onChange={trackInput}
         />
        <button>Search</button>
      </div>

      <h1>Cart</h1>

    </div>
  )
}

export default Navbar