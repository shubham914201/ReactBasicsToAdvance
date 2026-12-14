function Navbar({ setSearch }) {

  function handleSearch(event) {
    setSearch(event.target.value);
  }

  return (
    <div className="navbar">

      <h2 className="logo">YouTube</h2>

      <input
        type="text"
        placeholder="Search videos..."
        onChange={handleSearch}
      />

      <button>Search</button>

    </div>
  );
}

export default Navbar;
