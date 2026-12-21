const Student = require("../../src/models/student.model");

class StudentController {
  async createStudent(req, res) {
    try {
      // console.log(req.body)
      const { name, email, phone, city } = req.body;
      if (!name || !email || !phone || !city) {
        return res.status(404).json({
          status: false,
          message: "All filed is required",
        });
      }
      const studentdata = new Student({
        name,
        email,
        phone,
        city,
      });

      const data = await studentdata.save();

      if (data) {
        return res.status(201).json({
          status: true,
          message: "Student create successfully",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async getStudent(req, res) {
    try {
      const getData = await Student.find();
      if (getData) {
        return res.status(200).json({
          status: true,
          message: "Student get successfully",
          total: getData.length,
          data: getData,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async getStudentById(req, res) {
    try {
      const id = req.params.id;
      //console.log(id)

      const getDataById = await Student.findById(id);

      if (!getDataById) {
        return res.status(404).json({
          status: false,
          message: "Data not found",
        });
      } else {
        return res.status(200).json({
          status: true,
          message: "Student get successfully",
          data: getDataById,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async updateStudentById(req, res) {
    try {
      const id = req.params.id;
      const { name, email, phone, city } = req.body;

      const updateData = await Student.findByIdAndUpdate(
        id,
        {
          name,
          email,
          phone,
          city,
        },
        { new: true },
      );

      if (!updateData) {
        return res.status(404).json({
          status: false,
          message: "Data not found",
        });
      } else {
        return res.status(200).json({
          status: true,
          message: "Student update successfully",
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }

  async deleteStudentById(req, res) {
    try {
      const id = req.params.id;
      await Student.findByIdAndDelete(id);

      return res.status(200).json({
        status: true,
        message: "Student delete successfully",
      });
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
}

module.exports = new StudentController();
