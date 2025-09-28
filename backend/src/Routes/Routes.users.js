import {Router} from "express";
import Login from "../controller/login.js";
import Signup from "../controller/Signup.js";
import Loginvalidation from "../middleware/login.validation.js";
import signupvalidation from "../middleware/signup.validation.js";
import Logout from "../controller/loginout.js";
import Protectedroute from "../middleware/protected.js";
import checkauth from "../controller/checkauth.js";
import updateprofile from "../controller/profile_pics/update.profile.js";

const router = Router();
router.post("/login",Loginvalidation,Login);
router.post("/signup", signupvalidation, Signup);
router.post("/logout",Logout);
router.put("/update-profile",Protectedroute,updateprofile)
router.get("/check",Protectedroute,checkauth);


export default router;