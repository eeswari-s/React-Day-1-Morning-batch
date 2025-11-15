import React from 'react'
import First from './Componets/First';

function App() {
  let a=10;
  return (
  <>
<h1>hello{a}</h1>

<First window={a} />
  </>
  )
}

export default App
 