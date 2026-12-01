const express = require("express");
const {addStudent,getStudent,updateStudent,deleteStudent} = require ('../controllers/student');

const router = express.Router();

router.post("/", addStudent); //GET /students
router.get("/:id",getStudent); //GET /students/:id
router.put("/:id",updateStudent);
router.delete("/:id",deleteStudent);
module.exports = router;