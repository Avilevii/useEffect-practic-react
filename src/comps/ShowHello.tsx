import React, { useEffect } from 'react'

export default function ShowHello() {
    useEffect(()=> {
        console.log("Hello Operator")
    }, [])
  return (
    <div></div>
  )
}
