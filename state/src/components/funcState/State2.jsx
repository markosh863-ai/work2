
import React, { useState } from 'react'

function State2() {
  const [number, setNumber] = useState(0)  

  function plus()  {
    setNumber(number + 1)
  }

  function minus()  {
    if (number > 0) {   
      setNumber(number - 1)
    }
  }

  return (
    <div>
      <h1>counter with function component: {number}</h1>
      <button onClick={plus}> + </button>
      <button onClick={minus}> - </button>
    </div>
  )
}

export default State2

// hook useState - компонент ичиндеги маанилердин АБАЛЫН озгортуго жардам берет,