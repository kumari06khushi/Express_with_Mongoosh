const {getUser} = require("../service/auth");

async function restrictToLoggedinUserOnly(req,res,next)
{
   const userUid = req.cookies?.uid;

   if(!userUid){
      return res.redirect("/login");}  //id match nhi ki to (it mean --> agr id or paswd match nhi kiya to phir s login pagr p chla jayega)
  
      const user = getUser(userUid);

   if(!user) {
      return res.redirect("/login");
}
   req.user = user
   next();
}

async function checkAuth(req, res, next){
   const userUid = req.cookies?.uid;

   const user = getUser(userUid);


   req.user = user 
   next(); 
}

module.exports = {restrictToLoggedinUserOnly,checkAuth,};