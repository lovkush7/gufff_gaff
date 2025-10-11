import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/login/Login'
import Signup from './pages/signup/Signup'
import Home from './pages/home/Home'
import Useauthstore from './Authstore/useAuthStore'
import { useEffect } from 'react'
import "./App.css"

const App = () => {

  const {authUser,checkauth,isCheckingAuth} = Useauthstore();
  

  useEffect(()=>{
    checkauth()
  },[checkauth]);

   console.log('the auth user is'+authUser)
  if(isCheckingAuth && !authUser){
   return <div>Loading...</div>
  }

  return (
    <div className='app'>
      <Routes>
        <Route path='/' element={authUser ? <Home/> : <Navigate to="/login"/>}/>
        <Route path='/login' element={!authUser ? <Login/> : <Navigate to="/"/> }/>
        <Route path='/signup' element={!authUser ? <Signup/> : <Navigate to="/"/>}/>
      </Routes>
      
    </div>
  )
}

export default App
