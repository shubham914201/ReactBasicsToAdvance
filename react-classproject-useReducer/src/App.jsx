import './App.css'
import { useReducer } from 'react'
function App() {
   const [state, dispatch]=useReducer[reducer,0]

   function reducer(state,action){
    switch(action.type){

      case "increment":
        return state+1;

      case "decrement":
        return state-1;

      case "reset":
        return 0;

      default:
        return state;
    }
   }
  return (
    <div>
      <h1>Value {state}</h1>
      <button onClick={()=>dispatch({type:"INC"})}>INC</button>
      <button onClick={()=>dispatch({type:"DEC"})}>DEC</button>
      <button onClick={()=>dispatch({type:"INC"})}>Reset</button>
    </div>
  )
}

export default App
