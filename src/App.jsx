import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import EmployeeList from './Pages/EmployeeList'
import { Routes,Route } from 'react-router-dom'

import './App.css'
import AddEmployee from './Pages/AddEmployee'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path="/" element={<EmployeeList />} />
        <Route path="/AddEmployee" element={<AddEmployee />} />
    </Routes>
     
    </>
  )
}

export default App
