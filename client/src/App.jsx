import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import axios from 'axios'
import './App.css'

function App() {
  const [user, setUser] = useState(null)

  const test_connection = async() =>{
    let response = await axios.get("/api/v1/test/")
    console.log(response)
  }

  useEffect(()=>{
      test_connection()
  },[])

  useEffect(()=>{
    console.log(user)
  }, [user])

  return (
    <>
     <Outlet context={{ user, setUser }}/>
    </>
  )
}

export default App
