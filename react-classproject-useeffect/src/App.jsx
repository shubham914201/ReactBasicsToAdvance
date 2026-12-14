import { useEffect, useState } from 'react'
import './App.css'

function App() {

  /*
  const [value, setValue] = useState(0)
    const [name, setName] = useState("")
  function handelchange(){
    setValue(value+1);
  }
   
  function changeName(){
       setName("jerry");
  }
  console.log("re-render")
  useEffect(()=>
    {
      console.log("useefect trigred")
    },[])
    */
    /**  fetch() function to connect client with server */

    const ans=()=>{
    fetch("https://dummyjson.com/products")
    .then((res)=>{
         return res.json
    })
    .then((data)=>{
      console.log(data)
    })
    .catch((error)=>{
      console.log(error)
    })
  }
  return (
    
                
        // <div>
        //     <h2>value: {value}</h2>
        //     <button onClick={handelchange}>btn</button>
        //     <h2>name: {name}</h2>
        //     <button onClick={changeName}>btn1</button>
        // </div>

        <div>{ans}</div>

  )
}

export default App
