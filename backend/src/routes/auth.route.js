import express from 'express'
import { signup } from '../controller/auth.controller.js'
export const authroute=express.Router()
authroute.post('/signup',signup)
