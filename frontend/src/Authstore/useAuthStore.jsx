import {create} from "zustand"
import api from "../api/axios";

const Useauthstore = create((set)=>({
    authUser:null,
    isloggingup:false,
    isSigningup:false,
    isUpdatingProfile:false,
    isCheckingAuth:true,



    checkauth: async()=>{
        try{

            const res = await api.get("/auth/check");
            set({authUser:res.data.user});
            console.log("the auth user is "+res.data.user);

        }catch(err){
            console.error("the error is "+err);
            console.error("Auth check failed:", err.response?.data || err.message);
            set({authUser:null})
        }finally{
            set({isCheckingAuth:false})
        }
    },
    login: async(data)=>{
        // set({isloggingup:true});
        try{
            const res = await api.post("/auth/login",data);
            set({authUser:res.data})

        }catch(err){
            console.error("the error is"+err)
        }

    },
    sign: async(data)=>{
        try{
            const res = await api.post("/auth/signup",data);
            set({authUser:res.data})

        }catch(err){
            console.log("the error is "+err)
        }
    }
}));
export default Useauthstore;