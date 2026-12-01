const mongoose = require("mongoose");



//Schema
const userSchema = new mongoose.Schema(
    {
   firstName:{
    type: String,
    require: true,  // user need to fill
   } ,
   lastName: {
    type: String,
   },
   email: {
    type: String,
    require: true,
    unique: true, 
   },
   gender:{
      type: String,
   },
},
{timestamps: true}
);

//Model
const User = mongoose.model("user",userSchema);

module.exports = User;




//***** NOTES *** */

// Notice that in every case we use:
// const studentSchema = new mongoose.Schema({})
// const productSchema = new mongoose.Schema({})

// mongoose.model("student", userSchema);