import express from "express"
import {getAllProjectsDetails} from  "./projects.controllers.js"
import { getProjectProjectsFilterOption, getProjectStatusFilterOption, getTeamFilterOption } from "../common/commonApiControllers.js"
// import controllers

//initiliaize router
const router = express.Router()

// get all projects
router.get("/projectlist",getAllProjectsDetails)

// get filter option teams
router.get("/teams",getTeamFilterOption)

// get products filter option
router.get('/products',getProjectProjectsFilterOption)

router.get('/status',getProjectStatusFilterOption)


export default router;
