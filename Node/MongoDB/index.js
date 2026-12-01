const express = require("express");
const fs = require("fs");


const{ logReqRes} = require("./Middleware");     // emport krna.
const {connectMongoDb} = require ('./connection');
const userRouter = require("./routes/user");


const app = express();
const PORT = 8000;

//connection
connectMongoDb('mongodb://127.0.0.1:27017/youtube-app-1').then(()=>console.log("Mongodb connected!")
);



// Middleware - Plugin
app.use(express.urlencoded({extended: false}));

app.use(logReqRes("log.txt"));

app.use("/user",userRouter);  //"Whenever a request starts with /user, send it to userRouter."


app.listen(PORT,()=>console.log(`Server started at Port: ${PORT}`) );




// ******* NOTES *******//z

//1. app.use()    is used to register middleware.

// Middleware is a function that runs before your route handler(The middleware executes first, then the route.).

// 2. express.urlencoded()
// This middleware is used to read form data (HTML <form> data) sent with the request(Express converts the form data into a JavaScript object.).
// Without the middleware:
// Express doesn't automatically understand the incoming form data.