const mongoose = require("mongoose");
require('dotenv').config();

const connectDb = ()=>{
mongoose.connect(process.env.DB_URL||"mongodb://127.0.0.1:27017/ecom")
.then((data)=>{
    console.log("Data base connected Successfully",data.connection.host)
})
.catch((err)=>{
    console.log("dB not connected",err.message)
})
}

module.exports = connectDb;
