
import './App.css'

function App() {
  function FetchExample(){
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((res)=>{
       return res.json()
    })
    .then((data)=>{
      console.log(data);
      
    })
  }
  
  return (
    <>
      {/* {FetchExample()} */}
      <button onClick={FetchExample}>Fetch Users</button>
    </>
  )
}

export default App
