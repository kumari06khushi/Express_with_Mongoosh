const students = require ("../data/student");


 async function getStudent(req,res) {
    const id = Number(req.params.id);
       const student = students.find((student => student.id === id));
   if(!student)return res.status(404).json({error:"This student Id is  not exit"});
   return res.json(student);
 }

  async function updateStudent(req,res) {
    const id = Number(req.params.id);
       const student = students.find((student => student.id === id));
        if(!student)return res.status(404).json({error:"This student Id is  not exit"});
    
        const { age, course } = req.body;

         if (age !== undefined) {
        student.age = age;
    }
       if (course !== undefined) {
        student.course = course;
    }

     return res.json({
        message: "Student updated successfully",
        student,
    });
    }

     async function deleteStudent(req,res) {
    const id = Number(req.params.id);

    // Find the index of the student
       const index = students.findIndex((student => student.id === id));
        if(index == -1){
         return res.status(404).json({error:"This student Id is  not exit"});
        }

        // Remove the student from the array
    const deletedStudent = students.splice(index, 1);

    // Send response
    return res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
   }
      
        

   
 async function addStudent(req,res){
const student = req.body;
if(!student.name || !student.id || !student.age || !student.course){  
return res.send("All required fields must be provided.");
}

students.push(student);

res.send("students added successfully");
}  // y function data create krta h


module.exports = {addStudent,getStudent,updateStudent,deleteStudent};

// NOTES----
// !student.name ---> agr student k name nhi h to loop k under  jao