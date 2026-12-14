import UserCard from "./components/UserCard"
import img1 from "./assets/IMG1.jpg"
import "./App.css";
function App() {
  
  return (
    <div className="container" style={{borderRadius:"20px",
        border: "2px solid black",
        padding: "20px"}}>
      <UserCard  name="Maharana pratap" desc="desc1" image={img1}  style={{ backgroundColor: "lightblue"}}/>
      <UserCard  name="Prithvi raj chauhan" desc="desc2" image={img1} style={{ backgroundColor: "lightblue"}} />
      <UserCard  name="Chandra Gupta"  desc="desc3" image={img1} style={{ backgroundColor: "lightblue"}}/>
    </div>
  )
}

export default App
