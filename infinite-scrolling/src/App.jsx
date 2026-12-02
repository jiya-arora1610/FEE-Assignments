import React, { useState } from 'react'
import InfiniteScrolling from './InfiniteScrolling'
import { CounterContext } from './CounterContext';
import ShowCounter from './ShowCounter';

const App = () => {
const [count, setCount] = useState(5);

  return (
    <>
      <CounterContext.Provider value={count}>
        <h1>My Application</h1>  
        <ShowCounter/>
        <InfiniteScrolling/>
        
      </CounterContext.Provider>
    </>
    

  )
}

export default App