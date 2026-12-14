import './Navbar.css'
const Navbar = ({setSearch}) => {
  return (
    <div className="A">
        <h1>Logo</h1>
        <h1>Men</h1>
        <h1>Women</h1>
        <h1>Kids</h1>
        <h1>Home</h1>
        <h1>Beauty</h1>
        <h1>Genz</h1>
        <h1>Studio</h1>
        <input type="text" placeholder="search product" onChange={(e)=>{setSearch(e.target.value)}}/>
        <h1>profile</h1>
    </div>
  )
}

export default Navbar