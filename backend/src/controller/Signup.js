
import generatetoken from "../lib/jwt.cookie.js";
import usermodel from "../models/User.models.js";
import bcrypt from "bcryptjs";
const Signup = async(req,res)=>{
    try{
     const {firstName,email,password} = req.body;
     const user=await usermodel.findOne({email});
        API= @$426$@7fvnhss257*?afyrx

     if(user){
       return res.status(400).json({success:false,message:"user already exist"});

     }
     const hashedpassword = await bcrypt.hash(password,10)
     const User = new usermodel({
        firstName,
        email,
        password:hashedpassword
    });
     await  User.save();

     
        generatetoken(res,User._id);
        
      
     
     res.status(200).json({
        success:true,
        message: "signup successfully",
        firstName:User.firstName,
        email:User.email,
     
     })
    


    }catch(err){
        console.error("the error is"+err)
    }

}
export default Signup;
