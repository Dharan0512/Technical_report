import express from "express"
const router = express.Router()
import {ldapLoginApi} from  "../auth/auth.controllers.js"

// router.get("/callback", callback)

// router.get(
//     '/login',
//     setRedirectURL,
// );

router.route("/login").post(ldapLoginApi);

export default router;
