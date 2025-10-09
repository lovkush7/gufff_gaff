import {create} from "zustand"
import api from "../api/axios";

const Useauthstore = create((get,set)=>({
    authUser:null,
    isloggingup:false,
    isSigningup:false,
    isUpdatingProfile:false,
    isCheckingAuth:true,



    checkauth: async()=>{
        try{

            const res = await api.get("/auth/check");
            set({authUser:res.data});
            // console.log(res.data);

        }catch(err){
            console.error("the error is "+err);
            console.error("Auth check failed:", err.response?.data || err.message);
            set({authUser:null})
        }
    }
}));
export default Useauthstore;