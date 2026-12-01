const express = require ("express");
const studentRouter = require ("./routes/student")


const app = express();
const PORT = 5000;


app.use(express.json());

// Connect all student routes
app.use("/students", studentRouter);


app.listen(PORT,()=>console.log(`Server started Successfully at Port: ${PORT}`) );