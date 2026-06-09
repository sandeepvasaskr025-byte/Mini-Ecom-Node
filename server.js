const express = require("express");
const app = express();
const dotenv = require("dotenv");
const path = require("path");
const productRoute = require('./routes/productRoutes');
const userRoute = require('./routes/userRoutes')
const connectDb = require("./config/db");
const handleError = require("./middleware/error")
dotenv.config({ path: path.resolve(__dirname, ".env") });
process.on("uncaughtException",(err)=>{
    console.log(`Error : ${err.message}`);
    console.log("Server is shutting down, due to uncaught exception");
    process.exit(1);
})
const PORT = process.env.PORT || 3000;
console.log("Loaded PORT:", process.env.PORT);
connectDb();
app.use(express.json());
app.use("/api/v1",productRoute);
app.use("/api/v1",userRoute);
app.use(handleError)

app.listen(PORT,()=>{
    console.log(`Server is running on port:${PORT}`)
})