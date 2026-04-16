import { useState } from 'react'
import './App.css'
import StudentDashboard from './pages/student/studentDashboard'
import StudentLogin from './pages/student/studentLogin'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import StudentRegister from './pages/student/studentregister'
import FourOFour from './pages/student/FourOFour'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminLogin from './pages/admin/AdminLogin'

function App() {

  const [student, setStudent] = useState(null)

  const student1 = {
    name: "Ayush",
    email: "ayush@gmail.com",
    id: "245"
  }
  // setStudent(student1)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={StudentLogin}  />
        <Route path='/student/dashboard' Component={StudentDashboard} student={student1} />
        <Route path='/student/register' Component={StudentRegister} />
        <Route path='/*' Component={FourOFour} />
      </Routes>
    </BrowserRouter>
  )
}

export default App