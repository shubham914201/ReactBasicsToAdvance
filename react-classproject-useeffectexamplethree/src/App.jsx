import './App.css'

function App() {

     fetch("https://fakestoreapi.com/products")
     .then((res)=>{
         return res.json()
          })
     .then((data)=>{
      console.log(data);
      
     })

      fetch("https://dog.ceo/api/breeds/image/random")
     .then((res)=>{
         return res.json()
          })
     .then((data)=>{
      console.log(data);
      
     })

      fetch("https://catfact.ninja/fact")
     .then((res)=>{
         return res.json()
          })
     .then((data)=>{
      console.log(data);
      
     })

      fetch("https://official-joke-api.appspot.com/random_joke")
     .then((res)=>{
         return res.json()
          })
     .then((data)=>{
      console.log(data);
      
     })

       fetch("https://api.github.com/users")
     .then((res)=>{
         return res.json()
          })
     .then((data)=>{
      console.log(data);
      
     })
  return (
    
      <div>App</div>
  )
}

export default App
