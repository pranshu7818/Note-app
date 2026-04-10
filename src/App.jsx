import  { useState } from 'react'


const App = () => {
  
const [title, setTitle] = useState('')
const [details, setDetails] = useState('')
const [task, setTask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({title,details});
    setTask(copyTask)
    console.log(copyTask);
    
    

    setTitle('')
    setDetails('')
  } 

  const deleteNote =(idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
    
  }
  
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 flex-col items-start gap-5 p-10'>
            <h1 className='text-3xl font-bold'>Add Notes</h1>
            {/* PEHLA INPUT */}
          <input className=' w-full px-5 py-2 font-medium border-2 rounded outline-none' type="text"  placeholder='Enter Notes Heading' value={title} onChange={(e)=>{
            setTitle(e.target.value)
            
          }}/>
          {/* DETAILED WALA INPUT */}
        <textarea className='h-30 w-full  px-5 py-2 font-medium border-2 rounded outline-none' type="text" placeholder='Write Details Here'  value={details} onChange={(e)=>{
          setDetails(e.target.value)
        }}
        />
        <button className= 'w-1/4 active:scale-95 bg-white text-black px-5 py-2 rounded'>Add note</button>
       
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className= ' flex flex-wrap  items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){
            return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 rounded-2xl  text-black px-4 pt-8 pb-3 bg-cover bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
            <div> 
               <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                   <p className='mt-3 leading-tight text-xs font-semibold text-gray-700'>{elem.details} </p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)
            }} className='w-full text-white bg-red-500 py-1 text-xs font-bold cursor-pointer active:scale-95 rounded-full'>Delete</button>
            </div>
          })}
          
                           
        </div>
      </div>
    </div>

  )
}

export default App