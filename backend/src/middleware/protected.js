import jwt from "jsonwebtoken"
import "dotenv/config"
import usermodel from "../models/User.models.js";
const Protectedroute = async(req,res,next)=>{
    try{
            console.log("Cookies received:", req.cookies);
        const token = req.cookies.jwt;
        console.log(token);
        if(!token){
            return res.status(400).json({success:false , message:"Unauthorized token"})
        }
        const decode = jwt.verify(token,process.env.JWT_SEC);
        if(!decode){
            return res.status(400).json({success:false,message:"invalid token"})
        }
        const user = await usermodel.findById(decode.userid).select("-password");

        if(!user){
            return res.status(400).json({success:false,message:"user not found"})
        }
    req.user = user;

    next();
    }catch(err){
        console.error("the error is"+err)
    }

}
export default Protectedroute;