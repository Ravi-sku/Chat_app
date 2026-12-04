import express from 'express'
import { checkAuth, login, logout, signup, updateProfile } from '../controller/auth.controller.js'
import { protectRoute } from '../middleware/auth.middleware.js'
export const authroute=express.Router()
authroute.post('/signup',signup)
authroute.post('/login',login)
authroute.post('/logout',logout)
authroute.put('/update-profile',protectRoute,updateProfile)
authroute.get('/check',protectRoute,checkAuth)