import express from "express";
import { getAllPartnersList } from "./partnersControllers.js";
const router = express.Router()

// get partners list
router.route("/").get(getAllPartnersList)


export default router;