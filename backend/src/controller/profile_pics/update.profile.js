import cloudinary from "../../lib/cloudinary.js";
import usermodel from "../../models/User.models.js";

const updateprofile =async(req,res)=>{
    try{
        const {profilepic} =req.body;
        const userid = req.user._id;

        if(!profilepic){
            return res.status(400).json({success:false ,message:"profile pic is not provided"})
        }

        const uploadres = await cloudinary.uploader.upload(profilepic);
        const updateuser = await usermodel.findByIdAndUpdate(userid,{profilepic:uploadres.secure_url},{new:true})

        res.json(updateuser);

    }catch(err){
        console.error("the error is"+err)
        res.status(300).json({success:false,message:"server error"})
    }
}
export default updateprofile;