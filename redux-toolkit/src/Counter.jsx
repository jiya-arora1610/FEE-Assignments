import React from 'react'
import { increment, decrement, reset, incrementbyvalue } from './features/CountSlice'
import { useDispatch } from 'react-redux'

const Counter = () => {
    const dispatch = useDispatch(); //using the redux actions created previously
  return (
    <>
        <button onClick= {()=>dispatch(increment())}>increment</button>
        <button onClick= {()=>dispatch(decrement())}>decrement</button>
        <button onClick= {()=>dispatch(reset())}>reset</button>
        <button onClick= {()=>dispatch(incrementbyvalue(5))}>increment by some value</button>
    </>
  )
}

export default Counter