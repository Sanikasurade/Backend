require('dotenv').config() 
const express = require ('express')
// import express from "express"
const app= express()
const port =  2000
app.get('/',(req,res)=>{
res.send("Hello World!")
})
app.get('/twitter',(req,res)=>{
    res.send('SanikaSurade')
})
app.get('/youtube',(req,res)=>{
    res.send('<h2>Visited YouTube </h2>')
})
app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on port ${port}` )
})




console.log("Travel with me!!");
