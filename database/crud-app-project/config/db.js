const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/myDataBase", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected");
    }
    catch(err){
        console.log("mongoDB connection fialed: ", err);
        process.exit(1);
    }
};

module.exports = connectDB;