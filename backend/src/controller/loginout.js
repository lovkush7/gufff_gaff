const Logout = (req,res)=>{
try{
res.cookie("jwt","",{maxAge:0})
res.status(200).json({success:true,message:"logout successful"})

}catch(err){
    console.error("the error is"+err)
}
}
export default Logout;