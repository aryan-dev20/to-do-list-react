import React, { useState } from 'react'

const App = () => {

const[task,setTask]=useState('')
const[list,setList]=useState([])  

const add=()=>{
  if(task){
  setList([...list,task])
  setTask("")
  }
}

const deleteTask = (index) => {
  setList(list.filter((_, i) => i !== index)
)     
  }

const clear=()=>{
  setList([])
}  



  return (
    <div className='text-center space-y-5 p-5 italic space-x-3 bg-[#f3f6f9] h-screen text-xl'>
      <h1>React</h1>
      <h1 className='font-bold text-2xl'>To Do List</h1>
     
      <input type="text" placeholder='Enter Task' onChange={(e)=>setTask(e.target.value)} value={task} className='border border-[#ddd] px-4 py-2 rounded-2xl' />
      <button onClick={add} className='px-4 py-2 bg-green-600 border border-green-700 rounded-3xl text-white' >Add</button>
      <button onClick={clear} className='px-4 py-2 bg-red-600 border border-red-700 rounded-3xl text-white' >Clear All</button>
      <h1 className='font-bold'>Task List :</h1>

       <ul className='text-center flex flex-col space-y-3' >
        {list.map((item,index)=>(
          <li className='bg-blue-50 px-4 py-2 rounded-3xl  self-center shadow shadow-blue-500' key={index}>
            • {item}
           <button onClick={()=>deleteTask(index)} >❌</button>
          </li>
        ))}
       </ul>

    </div>
  )
}

export default App