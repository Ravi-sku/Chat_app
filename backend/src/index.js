import express from "express"
import { authroute } from "./routes/auth.route.js";

const app=express()

app.use('/api/auth',authroute)

app.listen(5000,()=>{
    console.log(`app is running on port 5000`);
})