import express from "express"
import {getViewEnrichmentById, getEnrichmentRequest,getEnrichmentRequestDummy,getEnrichmentStatusFilterOption,getEnrichmentLoaStatusFilterOption,getPlaformDetails,getPlaformDetailsWithClientID,createNewEnrichmentRequest} from "./enrichmentControllers.js"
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
// create new enrichment
router.route("/apienrichment/request").post(createNewEnrichmentRequest)
// get apienrichment reqeust by id
router.route("/apienrichment/requests/:id").get(getViewEnrichmentById)

// dummy data routes
router.route("/apienrichmentdummy").get(getEnrichmentRequestDummy)



export default router;