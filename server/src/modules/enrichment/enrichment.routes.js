import express from "express"
import { acitvateMessageSetup, getProductsToEnrich, displayAPCodeDetails,createExistingApCode,getViewEnrichmentById, getEnrichmentRequest,getEnrichmentRequestDummy,getEnrichmentStatusFilterOption,getEnrichmentLoaStatusFilterOption,getPlaformDetails,getPlaformDetailsWithClientID,createNewEnrichmentRequest,createNewApCode} from "./enrichmentControllers.js"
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

// createApCode && existing AP code
router.route("/apienrichment/apcode")
.post(createNewApCode)
.patch(createExistingApCode)

// get apcode details
router.route("/apienrichment/apcode/:id").get(displayAPCodeDetails)

/*Products to enrich*/

// - display products
router.route("/apienrichment/products").get(getProductsToEnrich)

router.route("/apienrichment/messagesetup").post(acitvateMessageSetup)

// dummy data routes
router.route("/apienrichmentdummy").get(getEnrichmentRequestDummy)

// message setup


export default router;