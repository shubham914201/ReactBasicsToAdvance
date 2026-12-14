import { useState } from 'react'

import './App.css'

function App() {
  const [input, setInput] = useState("")
  //  function increase(){
  //      setScore(score+10);
  //  }

  //  function reset(){
  //       const s1=score;
  //      setScore(score-s1);
  //  }

   function handelChange(e){
        setInput(e.target.value);
   }
  return (
     /*  <div> 
        <h1>{score}</h1>
        
         <button onClick={increase}>score</button>
          <button onClick={reset}>reset</button>
       </div>  */

          <div>
             <h2>{input}</h2>
             
               <input type="text" value={input} onChange={handelChange}/>
             
          </div>
  )
}

export default App
