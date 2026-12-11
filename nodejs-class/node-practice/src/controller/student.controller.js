



class StudentController{

    getStudent(req,res){
       res.render('home',{
        title:"home page",
        name:"my name is raju"
       })

    }

    getabout(req,res){
       res.render('about',{
        title:"about page",
        post:{
         title:"dfhshufk",
         desc:"jdgkfgdskfs"
        },

        user:[
         {

         }
        ]
       })
    }

}



module.exports=new StudentController()