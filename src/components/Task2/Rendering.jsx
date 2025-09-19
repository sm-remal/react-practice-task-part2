import React, { useState } from 'react'
import './Rendering.css'

const Rendering = () => {
    // Show Message 
    const [message, setMessage]= useState("")
    const showMessage = () => {
        const message = "Hello, React Learner!!"
        setMessage(message)
    }
    // Hide Message 
    const hideMessage = () => {
        const message = "";
        setMessage(message)
    }
  return (
    <div className='container-1'>
        <h2>{message}</h2>
        <button onClickCapture={showMessage} className='btn-1'>Show</button>
        <button onClick={hideMessage} className='btn-1'>Hide</button>
    </div>
  )
}

export default Rendering