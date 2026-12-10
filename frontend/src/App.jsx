
import React, { useEffect } from 'react'
import Navbar from './component/Navbar'
import { Routes, Route, Navigate } from 'react-router'
import Homepage from './pages/Homepage'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import SettingPage from './pages/SettingPage.jsx'
import { useAuthStore } from './store/useAuthStore.js'
import { Toaster } from 'react-hot-toast'
import { LoaderCircleIcon } from 'lucide-react'
import { useThemeStore } from './store/useThemeStore.js'
import { useChatStore } from './store/useChatStore.js'

const App = () => {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore()
  const {getUsers}=useChatStore()
  const { theme } = useThemeStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])
useEffect(()=>{
  if(authUser){
    getUsers()
  }
},[authUser,getUsers])



  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  return (
    <div
      data-theme={theme}
      className="h-dvh flex flex-col overflow-hidden bg-base-200 text-base-content"
    >
      <Toaster />

      {isCheckingAuth ? (
        <div className="flex flex-1 justify-center items-center">
          <LoaderCircleIcon className="animate-spin size-10" />
        </div>
      ) : (
        <>
          <Navbar />

          <main className="flex-1 min-h-0 overflow-y-auto">
            <Routes>
              <Route
                path='/'
                element={authUser ? <Homepage /> : <Navigate to='/login' />}
              />

              <Route
                path='/login'
                element={!authUser ? <Login /> : <Navigate to='/' />}
              />

              <Route
                path='/signUp'
                element={!authUser ? <SignUp /> : <Navigate to='/' />}
              />

              <Route
                path='/setting'
                element={<SettingPage />}
              />

              <Route
                path='/profile'
                element={authUser ? <ProfilePage /> : <Navigate to='/login' />}
              />
            </Routes>
          </main>
        </>
      )}
    </div>
  )
}

export default App
