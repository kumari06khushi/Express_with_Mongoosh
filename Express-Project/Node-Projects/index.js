

const express = require ("express");
const path = require('path')   // import for html connection

const cookieParser = require ('cookie-parser');
const { connectToMongoDB} = require ("./connect")


const URL = require ('./models/url');

const urlRoute = require("./routes/url");
const staticsRoute = require ('./routes/staticRouter');
const userRoute = require ('./routes/user');
const {restrictToLoggedinUserOnly,checkAuth,} = require ('./middlewares/auth');

const app = express();
const PORT = 8011;

connectToMongoDB("mongodb://localhost:27017/short-url").then(() => console.log("Mongodb connected"));


// set the view engine to ejs (html connection)
app.set("view engine","ejs");
app.set("views", path.resolve("./views"));




app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

app.use("/url",restrictToLoggedinUserOnly,urlRoute);
app.use("/", checkAuth,staticsRoute);
app.use("/user",userRoute);

app.get("/url/:shortId",async(req,res)=>{
const shortId = req.params.shortId;
 const entry = await URL.findOneAndUpdate({
    shortId
    },
     {
    $push:{
        visitHistory:
        {
            timestamp:Date.now(),
        }
    },
}
);
if(!entry){
    return res.status(404).send("Short URL not found");
}
res.redirect(entry.redirectURL);
});



app.listen(PORT,() => console.log(`server Started at PORT:${PORT}`));



///*** NOTES*** */
// Use res.render to load up an ejs view file
// app.get("/test",async(req,res)=>{
//     const allUrls = await URL.find({});
//     return res.render('home')
// });
// app.use(express.json());
// "Is functionality ko har incoming request ke liye use karo."