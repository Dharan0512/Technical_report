import express from "express"
import {getEnrichmentRequest,getEnrichmentRequestDummy,getEnrichmentStatusFilterOption,getEnrichmentLoaStatusFilterOption,getPlaformDetails,getPlaformDetailsWithClientID} from "./enrichmentControllers.js"
import { getPartnersAndPlatformFiltersOption } from "../common/commonApiControllers.js";
const router = express.Router()

// router.get("/apienrichment",getEnrichmentRequest);
router.route("/apienrichment").get(getEnrichmentRequest);

// filter option
router.route("/projects/partners").get(getPartnersAndPlatformFiltersOption)
router.route("/projects/loastatuses").get(getEnrichmentLoaStatusFilterOption)
router.route("/projects/statuses").get(getEnrichmentStatusFilterOption)
router.route("/apienrichment/clients").get(getPlaformDetails)
router.route("/apienrichment/clients/:id").get(getPlaformDetailsWithClientID)

// dummy data routes
router.route("/apienrichmentdummy").get(getEnrichmentRequestDummy)



export default router;