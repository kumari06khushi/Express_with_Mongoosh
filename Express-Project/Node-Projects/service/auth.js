// const sessionIdToUserMap = new Map(); //Yaha ek Map banaya gaya hai.

const jwt = require("jsonwebtoken");
const secret = "@khushi$123";

// function setUser(id,user){
//     sessionIdToUserMap.set(id,user);
// }

// function getUser(id){
//     return sessionIdToUserMap.get(id);
// }

function setUser(user){
   return jwt.sign({
    _id: user._id,
    email: user.email,
   },secret);
}

function getUser(token){
    if(!token) return null;

     try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
    
}

module.exports = {
    setUser,
    getUser,
};




// **** NOTES ****//


//  Yaha ek Map banaya gaya hai. --->  const sessionIdToUserMap = new Map();
// Ye function Map me data store karta hai. --->  Map.set(key, value)
// Ye Map se data nikalta hai. ---> map.get(key)





