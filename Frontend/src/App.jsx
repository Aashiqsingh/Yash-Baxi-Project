// src/App.js
import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Signup } from './component/Signup'
import Login from './component/Login'
import { ForgetPassword } from './component/ForgetPassword'
import { OtpVerification } from './component/OtpVerification'
import { ResetPassword } from './component/ResetPassword'
import { DashBoard } from './component/DashBoard'
import PrivateRoute from './component/PrivateRoute'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgetPassword" element={<ForgetPassword />} />
        <Route path="/otpverification" element={<OtpVerification />} />
        <Route path="/resetPassword" element={<ResetPassword />} />
        {/* <Route path='/dashboard' element={<DashBoard />} /> */}

        {/* Protected Dashboard */}
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <DashBoard />
            </PrivateRoute>
          } 
        />
      </Routes>
    </>
  )
}

export default App
