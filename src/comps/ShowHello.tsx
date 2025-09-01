import React, { useEffect, useState } from 'react'

export default function ShowHello() {
    const [counter, setCounter] = useState(0)
    useEffect(()=> {
        console.log(counter)
    }, [counter])
  return (
    <div>
        <button onClick={()=> setCounter(counter + 1)}>{counter}</button>
    </div>
  )
}
