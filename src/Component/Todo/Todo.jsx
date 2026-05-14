import React, { useEffect, useState } from 'react'
import { MdCheck, MdDeleteForever } from 'react-icons/md';


export default function Todo() {
  const [inputValue, setInputValue] = useState(" ")
  const [task, setTask] = useState([]);
  const [dateTime, setDateTime] = useState("")
  const handleInputChange = (value) => {
    setInputValue(value);
  }

  const handleFormSubmit = (event) => {
    event.preventDefault();

    if (!inputValue) return;

    if (task.includes(inputValue)) {
      setInputValue("");


      return;
    }

    setTask((prevTask) => [...prevTask, inputValue]);

    setInputValue("");
  };
  // Date and Time
  useEffect(() => {

    const interval = setInterval(() => {
      const now = new Date();
      const formattedDate = now.toLocaleDateString();
      const formattedTime = now.toLocaleTimeString();

      setDateTime(`${formattedDate} - ${formattedTime}`);

    }, 1000)



    // todo handleDeleteTodo function
  }, []);
  const handleDeleteTodo = (value) => {
    console.log(task);
    console.log(value);
    const updatedTask = task.filter((curTask) => curTask !== value);
    setTask(updatedTask);
  };

  //Todo handleClearTodoData functionality
  const handleClearTodoData = () => {
    setTask([])
  }
  return (
   <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center pt-10 p-5 ">      <h1 className='text-4xl font-bold text-white text-center mb-4'>Todo List </h1>
      {/* Add Date and Time */}


     <h2 className='text-center mb-6'>
        <span className='bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl text-white text-lg font-semibold shadow-lg border border-white/30'>
          {dateTime}
        </span>
      </h2>

      <section className='bg-white/20 backdrop-blur-lg shadow-2xl rounded-3xl p-6  max-w-md border border-white/30 h-150 w-180 justify-center items-center'>
        <form className="flex gap-3 mb-6" onSubmit={handleFormSubmit}>
          <div>
            <input type="text" className='flex-1 px-4 py-3 rounded-xl outline-none bg-white text-black shadow-md' autoComplete='off' value={inputValue}
              onChange={(event) => handleInputChange(event.target.value)} />
          </div>
          <div>
            <button className='bg-black text-white px-5 py-3 rounded-xl hover:scale-105 transition duration-300' type='submit'>Add Task</button>
          </div>
        </form>
        <section className='myUnOrdList'>
          <ul>
            {
              task.map((curTask, index) => {
                return <li key={index}
                  className="flex items-center justify-between bg-white text-black p-1 rounded-2xl mb-4 shadow-lg">
                  <span className="font-medium">{curTask}</span>
                  <div >

                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl transition" onClick={() => handleDeleteTodo(curTask)}><MdDeleteForever />Delete</button>
                    <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-xl transition" ><MdCheck />Check</button>
                  </div>
                </li>
              })
            }
          </ul>
          <div>
            {/* //clear all button */}
            <button className='"w-full mt-4 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition' onClick={handleClearTodoData}>Clear All</button>
          </div>

        </section>
      </section>
    </div>
  )
}


