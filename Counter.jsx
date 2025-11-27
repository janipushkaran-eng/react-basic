import React from 'react'
import { useState } from 'react'
const Counter = () => {

    const[count,setCount]=useState(0)
    function handleClick(){
        setCount(count+1)
    }
    function handleClick1(){
        setCount(count-1)
    }
  return (
    <div>
        <p>Count:{count}</p>
        <button onClick={handleClick}>increment</button>
        <button onClick={handleClick1}>decrement</button>
    </div>
  )
}

export default Counter