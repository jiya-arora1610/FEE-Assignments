import React, { useContext } from 'react'
import { CounterContext } from './CounterContext'

const ShowCounter = () => {
    const count= useContext(CounterContext);
  return (
    <>
        <h1>Counter Value</h1>
        <p>{count}</p>
    </>
  )
}

export default ShowCounter