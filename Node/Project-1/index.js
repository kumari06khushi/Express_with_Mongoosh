const express = require("express");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

// Middleware - Plugin
app.use(express.urlencoded({extended: false}));


//Routes

app.get("/api/users", (req, res) => {
    return res.json(users);
});

//With user id
app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user)=>user.id === id);
    return res.json(users);
});

//POST
app.post("/api/users",(req, res)=>{
    //TOO - Create new user
    const body = req.body;
    console.log("Body",body);
    return res.json({status: "pending"});
});


//PATCH
app.patch("/api/users/:id",(req, res)=>{
     //TOO - edit the user with id
    return res.json({status: "pending"});
});


//DELETE
app.delete("/api/users/:id",(req, res)=>{
    //TOO - delete the user with id
    return res.json({status: "pending"});
});

// AFTER - Merge all the req (get ,puatch,delete)
app
.route("/api/users/:id").get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user)=>user.id === id);
    return res.json(users);
})
.patch((req,res) => {
    return res.json({status: "pending"});
})

.delete((req,res) => {
    return res.json({status: "pending"})
});



//GET /user - HTML Docuemnt Render
app.get("/users", (req, res) => {
    const html = `
        <ul>
            ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
        </ul>
    `;

    res.send(html);
});

app.listen(PORT,() => console.log(`Server Started at Port 8000`))




//******* NOTES***** */


// "api/users" -->  Ye URL hai.

// const user = users.find((user)=>user.id === id);  -----> ishka ky mtlb h. ex: 
// [
// {id:1,name:"A"},
// {id:2,name:"B"},
// {id:3,name:"C"}
// ]

//    /api/users/2 dale  --->  1==2 ❌

// 2==2 ✅

// Stop

//  output :-
// {
//    id:2,
//    name:"B"
// }

// : Why do we need app?

// The app object contains many methods that let you build your server.

// Without app, you cannot define routes or start the server.
