import express from "express"
import  mongoose from "mongoose";
import "dotenv/config"
import router from "./Routes/Routes.users.js";
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cors(
    {
        origin:"http://localhost:5173",
        credentials:true
    }
));
app.use(cookieParser());

app.use("/auth",router);

app.listen(8000,async()=>{
    try{
    console.log("server has started");
    await mongoose.connect(process.env.MONGO_CONN);
    console.log("connected to db")
    }catch(err){
        console.error("the error is "+err);
    }
})