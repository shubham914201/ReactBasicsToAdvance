// import {  useMemo, useState } from 'react'
// import './App.css'
// function child(){
//   console.log("child rerenders");
//     return <h1>Hello</h1>
// }
// function App() {
//   const [value, setValue] = useState(0)
//   const [number,setNumer]=useState(0);
//   function inc(){
//     setValue(value+1);
//   }
//   console.log('App component re-remdered');
  

//   function numb(){
//     setNumer(number+1);
//   }
//   const res = useMemo(()=>{
//     console.log('Calculation executed');
    
//     return number*5
//   },[number])
  
// return (
//   <div>
//       <h1>value: {value}</h1>
//       <button onClick={inc}>INC</button>
//       <button onClick={numb}>numb</button>
//        <h1> result: {res}</h1>
//        <h1>{child}</h1>
//       <child/>
//   </div>
// )
// }

// export default App
