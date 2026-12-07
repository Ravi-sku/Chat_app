import React from 'react'
import { useAuthStore } from '../store/useAuthStore'

const Login = () => {
    const {count,increase,happy}=useAuthStore()
  return (
    <div>
      <button className="btn btn-xl" onClick={increase}>Xlarge</button>
      {count}
      {happy}
    </div>
  )
}

export default Login
