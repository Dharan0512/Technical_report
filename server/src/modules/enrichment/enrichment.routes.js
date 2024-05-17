import express from "express"
import { 
    groupPartnerCodesforPlatform,
    getPartnerDetailsFromLaraList,

    blockEnrichProduct,

    deleteGroupExisitingProducts,
    getGroupingExisitingProducts,

    acitvateMessageSetup, 
    getProductsToEnrich, 
    displayAPCodeDetails,
    createExistingApCode,
    getViewEnrichmentById, 
    getEnrichmentRequest,
    getEnrichmentRequestDummy,
    getEnrichmentStatusFilterOption,
    getEnrichmentLoaStatusFilterOption,
    getPlaformDetails,
    getPlaformDetailsWithClientID,
    createNewEnrichmentRequest,
    createNewApCode, 
    groupPartnerCodesforCustomer,
    skipGroupPartnerCodesforCustomer,
    getProductGroupDetailsFromLaraList,
    getProductGroupDetailsFromLaraListOption,
    cancelEnrichProduct,
    unblockEnrichProduct,
    addEnrcihmentComments,
    updateEnrcihmentComments,
    displayEnrichmentComments,
    getBpCodesExtraction,
    getBpPairsExtraction,
    onHoldEnrichment,
    getAuditLogs,
    unBlockEnrichment,
    getEnrichmentAuditLogDummy,
    cancelEnrichmentRequest,
    getEmailLogs,
    updateEnrichmentRequest,
    getReportProductList,
    getTeamDetailsList,
    getEnrichmentReports,
    updateEnrichmentNotification,
    uploadNotifyAttachment,
    downloadNotifyAttachment,
    getBpPairsExtractionNotify,
    sendEnrichmentNotification,
    deleteEnrichmentRequest
} from "./enrichmentControllers.js"
import { getPartnersAndPlatformFiltersOptionWithoutPartnerCode,getPartnersAndPlatformFiltersOptionWithPartnerCode,getPartnersAndPlatformFiltersOptionWithBpCode,getLoaStatusFilterOption,getStatusFilterOption } from "../common/commonApiControllers.js";
import multer, { diskStorage } from "multer";

// const upload = multer.diskStorage({
    //  destination: function(req, file,callback){
        //     callback(null,'./server/src/uploads/')
// },
// filename: function(req, file, callback){
//     callback(null, file.originalname)
// } 
// });
const storage = multer.diskStorage({
    destination: function(req, file,callback){
        callback(null,__dirname,'./src/uploads/')
},
filename: function(req, file, callback){
    callback(null, file.originalname)
} 
    
})
// const upload = multer({storage: storage});
const upload = multer({ dest: './server/src/uploads/' });

const router = express.Router()

// router.get("/apienrichment",getEnrichmentRequest);
router.route("/").get(getEnrichmentRequest);

// filter option
// used for partner list in enrichment
// router.route("/projects/partners").get(getPartnersAndPlatformFiltersOptionWithPartnerCode)
// // used for partner list in projects 
// router.route("/projects/withoutcode/partners").get(getPartnersAndPlatformFiltersOptionWithoutPartnerCode)
// // test for Bp code in filter
// router.route("/projects/partners/code").get(getPartnersAndPlatformFiltersOptionWithBpCode);
// router.route("/projects/loastatuses").get(getLoaStatusFilterOption)
// router.route("/projects/statuses").get(getStatusFilterOption)
router.route("/clients").get(getPlaformDetails)
router.route("/clients/:id").get(getPlaformDetailsWithClientID)
// create new enrichment
router.route("/request").post(createNewEnrichmentRequest)
// get apienrichment reqeust by id
router.route("/requests/:id").get(getViewEnrichmentById)

// createApCode && existing AP code
router.route("/apcode")
.post(createNewApCode)
.patch(createExistingApCode)

// get apcode details
router.route("/apcode/:id").get(displayAPCodeDetails)

/*Products to enrich*/

// - display products
router.route("/products").get(getProductsToEnrich)

// message setup
router.route("/messagesetup").post(acitvateMessageSetup)

//  partner list for message of the product
router.route("/existing/products").get(getGroupingExisitingProducts).delete(deleteGroupExisitingProducts)

// block partner product
router.route("/products/block/:id").post(blockEnrichProduct)

router.route("/products/unblock/:id").post(unblockEnrichProduct)
// cancel partner product
router.route("/products/cancel").delete(cancelEnrichProduct)

// add partner code for customer - customer grouping
router.route("/grouping/customer").post(groupPartnerCodesforCustomer)

// skip partner code for customer - customer grouping
router.route("/grouping/customer/skip").post(skipGroupPartnerCodesforCustomer)

// add ap code to platform - platform grouping
router.route("/grouping/platform").post(groupPartnerCodesforPlatform)

// get search details for lara
router.route("/existing/partners/search").get(getPartnerDetailsFromLaraList)

// get search details form lara to get retreive from product group
router.route("/existing/productgroup/search").get(getProductGroupDetailsFromLaraListOption)

// get search details form lara to get retreive from product group
router.route("/existing/productgroup/:id").get(getProductGroupDetailsFromLaraList)

// comments

router.route("/comments/:id").get(displayEnrichmentComments).patch(updateEnrcihmentComments)
router.route("/comments").post(addEnrcihmentComments)

// extraction
router.route("/codes/extraction").get(getBpCodesExtraction)
router.route("/pairs/extraction").get(getBpPairsExtraction)
router.route("/pairs/notify/extraction").get(getBpPairsExtractionNotify)

/* swagger: To On hold the enrichment request */ 
router.route("/onhold/:id").patch(onHoldEnrichment);

/* swagger: To resume/unblock the enrichment request */ 
router.route("/unblock/:id").patch(unBlockEnrichment);

/* swagger: To delte the enrichment request */ 
router.route("/request/delete/:id").delete(deleteEnrichmentRequest)

/* swagger: To audit log enrichment request */ 
router.route("/auditlog/:id").get(getAuditLogs);

/* swagger: */
router.route("/cancel/:id").delete(cancelEnrichmentRequest)

/* swagger: */
router.route("/emaillog").get(getEmailLogs)

// edit form
router.route("/request/update/:id").patch(updateEnrichmentRequest)

// generate reports

// -- reports product list
router.route("/reports/productslist").get(getReportProductList)
router.route("/teams").get(getTeamDetailsList);
router.route("/reports").get(getEnrichmentReports)

// notifiaction
    // To update the api Enrichment products notification status

// router.route("/apienrichment/notificationStatus").post(updateEnrichmentNotificationStatus)
router.route("/notification/:id").post(updateEnrichmentNotification)
router.post("/notify/upload",upload.single('file'),uploadNotifyAttachment)
// download file by given path
router.get("/notify/download",downloadNotifyAttachment)
router.post("/notify/send",sendEnrichmentNotification)

// dummy data routes
router.route("/apienrichmentdummy").get(getEnrichmentRequestDummy)
router.route("/apienrichmentdummy/auditLog").get(getEnrichmentAuditLogDummy)

export default router;
