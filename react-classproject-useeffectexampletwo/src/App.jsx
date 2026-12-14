import './App.css'

function App() {
  
  let users=[
    {
      name:"tom",
      age:24
    }
  ]

   let fruits=[
    {
      name:"apple",
      price:100.0
    }
  ]
   let bikes=[
    {
      name:"bmw",
      color:"black"
    }
  ]
   let products=[
    {
      name:"one plus",
      price:30000.0,
      rating:5
    }
  ]

  return (
    
      <div className='A'>

        <div className='B'>
        {users.map((user)=>{
          return <div>
            <h3>{user.name}</h3>
            <h3>{user.age}</h3>
          </div>
        })}
        </div>

       
        {bikes.map((bike)=>(
          <div>
          <h3>{bike.name}</h3>
          <h3>{bike.color}</h3>
          </div>
        ))}

         {products.map((product)=>(
          <div>
          <h3>{product.name}</h3>
          <h3>{product.price}</h3>
          <h3>{product.rating}</h3>
          </div>
        ))}

         {fruits.map((fruit)=>(
          <div>
          <h3>{fruit.name}</h3>
          <h3>{fruit.price}</h3>
          </div>
        ))}

         
       
      </div>
  )
}

export default App
