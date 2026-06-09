const userSchema = require("../models/userModel");
const registerUser = async(req,res)=>{
     const { name, email, password } = req.body;
     const user = await userSchema.create({
        name,email,password,avatar:{
            public_id:"temp_id",
            url:"temp_url",
        }
     }) 
     res.status(201).json({success:true,user})
}
module.exports = {registerUser}