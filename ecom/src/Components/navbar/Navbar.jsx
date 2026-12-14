import './Navbar.css'

const Navbar = ({setSearch}) => {

    function track(event){
         setSearch(event.target.value)
    }

  return (
    <div className="navbar">
      <h1 className="logo">amazon</h1>

      <input
        type="text"
        className="search-input"
        placeholder="Search Amazon"
        onChange={track}
      />

      <button className="search-btn">🔍</button>
    </div>
  )
}

export default Navbar