require("dotenv").config()
const express=require('express')

const app=express()



app.get('/',(req,res)=>{
    res.send('<h1>home page</h1>')
})

app.get('/about',(req,res)=>{
    res.send('about page')
})

const Port=process.env.PORT


app.listen(Port,()=>{
    console.log(`server is running`)
})