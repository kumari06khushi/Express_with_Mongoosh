const { error } = require("console");
const fs = require("fs");
const os = require("os");

console.log(os.cpus().length); ///cpu length

//sync...Blocking
// fs.writeFileSync('./test.text','Hey There');

// //Async...non-blocking
// fs.writeFile('./test.text','Hello world Async',(err)=>{});

//  const result = fs.readFileSync('./contact.txt', "utf8")
//  console.log(result);

//  fs.readFile('./contact.txt', "utf8",(err,result)=>{
//     if(err){
//         console.log("error",err);
//     }
//     else{
//         console.log(result);
//     }
//  });

fs.appendFileSync("./test.text",`${Date.now()}Hello World\n`);

fs.cpSync("./test.text", "./copy.txt");

//delete file
fs.unlinkSync("./copy.txt");

 console.log(fs.statSync("./test.txt") );



//    ****  Notes ****


// 1. sync func --->  give return func and throw error if error in Code  (imp!)

// 2. async func ---->  return func nhi deta h ,ishe callback func deta padta jiske under y error  or result deta h agr code m koi error hua to(koi return function nhi deta h)  (imp!) 

// Default thread pool size = 4