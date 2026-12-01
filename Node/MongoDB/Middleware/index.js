
const fs = require("fs");
const { request } = require("http");

function logReqRes(filename){
   return(req,res, next) => {
 fs.appendFile(
        filename,
        `\n${Date.now()}: ${req.ip} ${req.method}: ${req.path}\n`,
        (err,data) =>{
            next();
        }
    );

    };
}

module.exports = { logReqRes,}



//****** NOTES   ****** */

// next  :- is a function that tells Express:
// "I'm done. Now go to the next middleware or route handler."