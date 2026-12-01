const mongoose = require("mongoose");

async function connectMongoDb(url) {
    // return mongoose.connect('mongodb://127.0.0.1:27017/youtube-app-1');
    //OR
        return mongoose.connect(url);

}

module.exports= {
   connectMongoDb,
}