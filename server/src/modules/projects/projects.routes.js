import express from "express"
import {getAllProjectsDetails} from  "./projects.controllers.js"
import { getProjectProjectsFilterOption, getProjectStatusFilterOption, getTeamFilterOption } from "../common/commonApiControllers.js"
// filter controllers form enrichment route.
import {getPartnersAndPlatformFiltersOptionWithPartnerCode,getPartnersAndPlatformFiltersOptionWithoutPartnerCode,getPartnersAndPlatformFiltersOptionWithBpCode,getLoaStatusFilterOption,getStatusFilterOption } from "../common/commonApiControllers.js"
import { getTeamDetailsList } from "../enrichment/enrichmentControllers.js"

//initiliaize router
const router = express.Router()

//common filters
router.route("/partners").get(getPartnersAndPlatformFiltersOptionWithPartnerCode)
// used for partner list in projects 
router.route("/withoutcode/partners").get(getPartnersAndPlatformFiltersOptionWithoutPartnerCode)
// test for Bp code in filter
router.route("/partners/code").get(getPartnersAndPlatformFiltersOptionWithBpCode);
router.route("/loastatuses").get(getLoaStatusFilterOption)
router.route("/statuses").get(getStatusFilterOption)
router.route("/teams").get(getTeamDetailsList);

// get all projects
router.get("/projectlist",getAllProjectsDetails)

// get filter option teams
router.get("/teams",getTeamFilterOption)

// get products filter option
router.get('/products',getProjectProjectsFilterOption)

router.get('/status',getProjectStatusFilterOption)


export default router;
