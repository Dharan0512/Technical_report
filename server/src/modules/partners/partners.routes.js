import express from "express";
import { getCategoryFilterList,getAllPartnersList,getPartnersFilterList, getSegmentFilterList } from "./partnersControllers.js";
const router = express.Router()

// get partners list
router.route("/").get(getAllPartnersList)

// filter partners api
router.route('/filter/partners').get(getPartnersFilterList)
router.route('/filter/categories').get(getCategoryFilterList)
router.route('/filter/segments').get(getSegmentFilterList)

// parter type: default
// category:
// https://niya-api-uat.cma-cgm.com/technical/ecustomers/swagger/index.html#tag/Projects/operation/GetAllProjectPartnerCategories
// partner code:
// --delete that filter.
// UO code:
// --text - todo
// segment:
// https://niya-api-uat.cma-cgm.com/technical/ecustomers/swagger/index.html#tag/Projects/operation/GetAllProjectSegments
// Ga:
    // default
// active:
    // default
export default router;