const http = require("http");
const fs = require("fs");

// const myServer = http.createServer((req , res)=> {
//     console.log("New Req Rec.");
//     res.end("Hello From Server");
// });


const myServer = http.createServer((req , res)=> {
    const log = `${Date.now()}:${req.url} New Req Receive\n`;
    fs.appendFile("log.txt",log,(err,data) => {
        switch(req.url){
            case '/': res.end("HomePage");
            break;
            case '/about':res.end("i am khushi")
            break;
            default:
                res.end("404 Not found")
        }
        res.end("Hello From server Side Again");
    });

});

myServer.listen(8000, ()=> console.log("Server Started!"));


// ***** Notes ****


// here http is module
//  URL (uniform Resource Locator)

// get ---> data Recieved
// post ---> send data
// put --> Upload

//## version 4.18.3

// 1st Part --> 4 --> Major Release / Breaking update 
// 2nd part --> 18 --> Recommended Bug Fix (security fix)
// 3rd part --> 3 --> (Minor Fixes(optional))
// ^ - Install all Recommended and Minor Fixes Automatically (4.12.3, 4.13.2, 4.14.1 )

// ~4.18.5
// ~4.18.4
// ~4.18.2 --> (4.19.2 Noo)

// Ab server ko decide karna hota hai ki kis URL par kya response bhejna hai. Isliye switch(req.url) use kiya gaya hai.

