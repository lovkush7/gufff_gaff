const checkauth =(req,res)=>{
    try{
   res.status(200).json(req.user)
    }catch(err){
        console.error("the error is "+err);
       res.status(400).json({success:false,message:"server problem"})
    }
}
export default checkauth;