import Navbar from "./navbar/Navbar"
import { useState } from "react"
const Task = () => {
    const [cmp, setComp]=useState([])
    const Task=[
        {
        taskname:"learn js"
       },
       {
        taskname:"learn java"
       },
       {
        taskname:"learn sql"
       }
]

function taskComp(task){
    setComp([...cmp,task])
}
  return (
    <div>
        <Navbar/>
        <h1>Total Task {Task.length}</h1>
         {Task.map((task)=>{
            return (
                <div>
                   <h3> {task.taskname} </h3>
                    <button onClick={()=>{taskComp(task)}}>mark completed</button> 
                </div>
            )
         })}

         <comp cmp={cmp}></comp>

         <div>
            <h1>Your Tasks</h1>
            {cmp.map((item)=>{
                return (
                    <div>
                        <h3>{item.taskname}</h3>
                        <h3>Completed</h3>
                    </div>
                ) 
            })}
         </div>
    </div>


  )
}

export default Task