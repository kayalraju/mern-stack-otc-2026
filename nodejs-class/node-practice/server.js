require("dotenv").config()
const express=require('express')
const ejs=require('ejs')

const app=express()



 app.set('view engine','ejs')
 app.set('views','views')

const studentRoute=require('./src/router/student.route')
app.use(studentRoute)


const Port=process.env.PORT


app.listen(Port,()=>{
    console.log(`server is running`)
})