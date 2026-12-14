const Navbar = ({setSearch}) => {
  return (
    <div>
        <div>
        <div>Flipkart</div>
        <div>Minutes</div>
        <div>Travel</div>
        <div>Grocery</div>
        <h3>Bangalore</h3>
        </div>
        <input type="text" placeholder="search product brand and more" onChange={(e) => setSearch(e.target.value)}/>
    </div>
  )
}

export default Navbar