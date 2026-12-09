import React, { useEffect } from 'react'
import Navbar from './component/Navbar'
import { Routes , Route, Navigate } from 'react-router'
import Homepage from './pages/Homepage'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import SettingPage from './pages/SettingPage.jsx'
import { useAuthStore } from './store/useAuthStore.js'
import { Toaster } from 'react-hot-toast'


const App = () => {
  const {authUser,checkAuth}=useAuthStore()
  useEffect(()=>{
    checkAuth()
  },[checkAuth])

  
  return (
    <>
     <Toaster />
    <Navbar/>
    <Routes>
      <Route path='/' element={authUser ? <Homepage/> : <Navigate to='/login'/>}/>
      <Route path='/login' element={ !authUser ? <Login/> : <Navigate to='/'/> }/>
      <Route path='/signUp' element={!authUser ? <SignUp/> : <Navigate to='/'/>} />
      <Route path='/setting' element={<SettingPage/>} />
      <Route path='/profile' element={authUser ? <ProfilePage/> : <Navigate to='/login'/>} />
    </Routes>
    </>
  )
}

export default App
