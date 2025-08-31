import { useState } from 'react'
import UserContextProvider from './context/UserCOntextProvider' // Make sure the file name matches
import Login from './component/login'
import Profile from './component/profile'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
      <h1>Chaiwithcode</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
