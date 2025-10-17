import './App.css'
import { Routes,Route, Navigate  } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/login'
import Dashboard from  './pages/dashboard'
import { isLoggedIn } from './utilities/auth'


function App() {


  return (
    <>
     <Routes>
      <Route path='/' element={<Navigate to='/register' />} />
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route
        path='/dashboard'
        element={isLoggedIn() ? <Dashboard /> : <Navigate to='/login' />}
      />
    </Routes>
    </>
  )
}

export default App