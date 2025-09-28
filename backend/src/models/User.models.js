import mongoose from "mongoose";
// import { type } from "os";


const Userschema = new mongoose.Schema({
    firstName:{
        type:String,
        require: true
    },
      email:{
        type:String,
        require: true,
        unique:true
    },
      password:{
        type:String,
        require: true
    }
});

const usermodel = new mongoose.model("user",Userschema);

export default usermodel;