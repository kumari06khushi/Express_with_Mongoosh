const http = require("http");
const express = require("express");

const app = express();


app.get("/",(req,res) => {
    return res.send(`Hey ${req.query.name}`);
});

app.get("/about",(req,res) => {
    return res.send("Hello From About page");
});

const myServer = http.createServer(app);
myServer.listen(8000, () => console.log("server Started"));

//   ya to niche wala

// app.listen(8000,() => console.log("server Started!"));

// ****** NOTES ******
 
// const app = express(); ----->> 👉 Express ko chalu (initialize) karna aur uska control app naam ke variable me rakhna.