const express=require('express');
const studentController = require('../controller/student.controller');
const Router=express.Router()






Router.post('/create/student',studentController.createStudent)
Router.get('/students',studentController.getStudent)






module.exports=Router











