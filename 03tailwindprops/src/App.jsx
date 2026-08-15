// import { useState } from 'react'

// function App() {
//   const [counter, setCounter] = useState(15)

//   const addValue = () => {
//     if (counter < 30) {
//       setCounter(counter + 1)
//     }
//   }

//   const decValue = () => {
//     if (counter > 0) {
//       setCounter(counter - 1)
//     }
//   }

//   return (
//     <>
//       <h1 className="text-5xl font-bold text-blue-500">
//         Chai aur React
//       </h1>

//       <h2 className="text-2xl">
//         Counter value: {counter}
//       </h2>

//       <button
//         className="bg-blue-500 text-white px-4 py-2 rounded"
//         onClick={addValue}
//       >
//         Add value
//       </button>

//       <br />

//       <button
//         className="bg-red-500 text-white px-4 py-2 rounded"
//         onClick={decValue}
//       >
//         Remove value
//       </button>
//     </>
//   )
// }

// export default App

import './App.css'
import Card from './components/Card'

function App() {
  return (
    <>
      <Card username="Aaryan" btnText = "Hello"/>
      <Card username = "Hitesh Sir" btnText = "Namaste"/>
    </>
  )
}

export default App