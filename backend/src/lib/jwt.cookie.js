import jwt from "jsonwebtoken";
import "dotenv/config"

const generatetoken = ( res,userid)=>{
const Token = jwt.sign(
    {userid},
    process.env.JWT_SEC,
    {expiresIn:"7d"}
);
     console.log("userid received in generatetoken:", userid);
     
res.cookie("jwt",Token,{
    maxAge:7 * 24 * 60 * 60 * 1000,
     httpOnly: true,
       sameSite: "lax",  // prevents JS access (XSS protection)
      secure: false,     // cookie only sent on HTTPS
  // CSRF protection
})
}
export default generatetoken;