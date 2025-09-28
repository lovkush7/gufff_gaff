import Joi from "joi"


const Loginvalidation = (req,res,next)=>{
    try{
        const schema = Joi.object({
            email:Joi.string().email().min(4).max(15).required(),
            password:Joi.string().min(4).max(10).required()
        });

        const {error}= schema.validate(req.body);

        if(error){
            res.status(400).json({success:false,message:"validation error "})
        }
        next();

    }catch(err){
        console.error("the error is "+ere)
    }

}
export default Loginvalidation;