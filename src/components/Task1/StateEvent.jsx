// Task - 1: State and Event Handling
import { useState } from 'react'
import './StateEvent.css'

const StateEvent = () => {
    const [count, setCount] = useState(0)
    const countFunctionAdd = () => {
    const newCount = count + 1;
    setCount(newCount)
  }
    const countFunctionDel = () => {
      if(count <= 0){
        return
      }
    const newCount = count - 1;
    setCount(newCount)
  }

    const countFunctionReset = () => {
    const newCount = count * 0;
    setCount(newCount)
  }

  return (
    <div className='container'>
        <h1>{count}</h1>
        <button onClick={countFunctionAdd} className='btn'>Add</button>
        <button onClick={countFunctionDel} className='btn'>Delete</button>
        <button onClick={countFunctionReset} className='btn'>Reset</button>
    </div>
  )
}

export default StateEvent