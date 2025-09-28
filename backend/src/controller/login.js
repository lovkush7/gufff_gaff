import bcrypt from "bcryptjs";
import usermodel from "../models/User.models.js";
import generatetoken from "../lib/jwt.cookie.js";

const Login = async(req,res)=>{
    try{
   const {firstName,email,password} = req.body;

   const user = await usermodel.findOne({email});

   if(!user){
    return res.json({success:false,message:"user is not exist please signup first"});
   }
   const ispassequal = await bcrypt.compare(password,user.password);
   if(!ispassequal){
    return res.status(400).json({success:false,message:"please check the password"});
   }
   generatetoken(res,user._id);

   res.status(200).json({
    success:true,
    message:"login successfully",
    firstName:user.firstName,
    email:user.email
   })

   
    }catch(err){
        console.error("the error is"+err);
    }

}
export default Login;