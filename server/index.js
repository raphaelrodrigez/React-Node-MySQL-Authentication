// const express = require('express');
// const cors = require('cors')
import express from "express"
import cors from "cors"
import authRouters from './routes/authRouters.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/auth', authRouters)

app.listen(3000, ()=>{
    console.log("server is runing")
})
