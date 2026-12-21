const Student = require("../../models/student.model");

class StudentEjsController {
  async listStudent(req, res) {
    try{
        const data= await Student.find()
      
        return res.render("student/list",{
            data:data
        });

    }catch(error){
        console.log(error.message)
    }
    
  }
  async addStudent(req, res) {
    return res.render("student/add");
  }
  async createStudent(req, res) {
    try {
      // console.log(req.body)
      const { name, email, phone, city } = req.body;
      if (!name || !email || !phone || !city) {
        console.log("all filed is required");
        return res.redirect("/add/student");
      }
      const studentdata = new Student({
        name,
        email,
        phone,
        city,
      });

      const data = await studentdata.save();
      return res.redirect("/list/student");
    } catch (error) {
      console.log("failed");
    }
  }

  async deleteStudent(req,res){
    try {
      const id = req.params.id;
      await Student.findByIdAndDelete(id);

      return res.redirect('/list/student')
    } catch (error) {
      console.log('failed')
    }
  }
}

module.exports = new StudentEjsController();
