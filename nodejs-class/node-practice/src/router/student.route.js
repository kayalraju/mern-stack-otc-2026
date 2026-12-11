const express=require('express');
const studentController = require('../controller/student.controller');
const Router=express.Router()





Router.get('/',studentController.getStudent);
Router.get('/about',studentController.getabout);




module.exports=Router











