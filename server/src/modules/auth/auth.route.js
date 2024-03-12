import express from "express"
const router = express.Router()
import {ldapLoginApi} from  "../auth/auth.controllers.js"
import { getLdapLoginDummy } from "../enrichment/enrichmentControllers.js";

// router.get("/callback", callback)

// router.get(
//     '/login',
//     setRedirectURL,
// );

// router.route("/login").post(ldapLoginApi);
router.route("/login").post(getLdapLoginDummy);

export default router;
