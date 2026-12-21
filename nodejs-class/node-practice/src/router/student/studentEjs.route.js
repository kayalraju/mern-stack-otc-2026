const express=require('express');
const studentEjsController = require('../../controller/student/studentEjs.controller');

const Router=express.Router()






Router.get('/list/student',studentEjsController.listStudent)
Router.get('/add/student',studentEjsController.addStudent)
Router.post('/create/student',studentEjsController.createStudent)
Router.get('/delete/student/:id',studentEjsController.deleteStudent)








module.exports=Router











