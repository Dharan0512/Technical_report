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
router.route("/apienrichment").get(getEnrichmentRequest);

// filter option
// used for partner list in enrichment
router.route("/projects/partners").get(getPartnersAndPlatformFiltersOptionWithPartnerCode)
// used for partner list in projects 
router.route("/projects/withoutcode/partners").get(getPartnersAndPlatformFiltersOptionWithoutPartnerCode)
// test for Bp code in filter
router.route("/projects/partners/code").get(getPartnersAndPlatformFiltersOptionWithBpCode);
router.route("/projects/loastatuses").get(getLoaStatusFilterOption)
router.route("/projects/statuses").get(getStatusFilterOption)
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

// message setup
router.route("/apienrichment/messagesetup").post(acitvateMessageSetup)

//  partner list for message of the product
router.route("/apienrichment/existing/products").get(getGroupingExisitingProducts).delete(deleteGroupExisitingProducts)

// block partner product
router.route("/apienrichment/products/block/:id").post(blockEnrichProduct)

router.route("/apienrichment/products/unblock/:id").post(unblockEnrichProduct)
// cancel partner product
router.route("/apienrichment/products/cancel").delete(cancelEnrichProduct)

// add partner code for customer - customer grouping
router.route("/apienrichment/grouping/customer").post(groupPartnerCodesforCustomer)

// skip partner code for customer - customer grouping
router.route("/apienrichment/grouping/customer/skip").post(skipGroupPartnerCodesforCustomer)

// add ap code to platform - platform grouping
router.route("/apienrichment/grouping/platform").post(groupPartnerCodesforPlatform)

// get search details for lara
router.route("/apienrichment/existing/partners/search").get(getPartnerDetailsFromLaraList)

// get search details form lara to get retreive from product group
router.route("/apienrichment/existing/productgroup/search").get(getProductGroupDetailsFromLaraListOption)

// get search details form lara to get retreive from product group
router.route("/apienrichment/existing/productgroup/:id").get(getProductGroupDetailsFromLaraList)

// comments

router.route("/apienrichment/comments/:id").get(displayEnrichmentComments).patch(updateEnrcihmentComments)
router.route("/apienrichment/comments").post(addEnrcihmentComments)

// extraction
router.route("/apienrichment/codes/extraction").get(getBpCodesExtraction)
router.route("/apienrichment/pairs/extraction").get(getBpPairsExtraction)
router.route("/apienrichment/pairs/notify/extraction").get(getBpPairsExtractionNotify)

/* swagger: To On hold the enrichment request */ 
router.route("/apienrichment/onhold/:id").patch(onHoldEnrichment);

/* swagger: To resume/unblock the enrichment request */ 
router.route("/apienrichment/unblock/:id").patch(unBlockEnrichment);


/* swagger: To audit log enrichment request */ 
router.route("/apienrichment/auditlog/:id").get(getAuditLogs);

/* swagger: */
router.route("/apienrichment/cancel/:id").delete(cancelEnrichmentRequest)

/* swagger: */
router.route("/apienrichment/emaillog").get(getEmailLogs)

// edit form
router.route("/apienrichment/request/update/:id").patch(updateEnrichmentRequest)

// generate reports

// -- reports product list
router.route("/apienrichment/reports/productslist").get(getReportProductList)
router.route("/apienrichment/teams").get(getTeamDetailsList);
router.route("/apienrichment/reports").get(getEnrichmentReports)

// notifiaction
    // To update the api Enrichment products notification status

// router.route("/apienrichment/notificationStatus").post(updateEnrichmentNotificationStatus)
router.route("/apienrichment/notification").post(updateEnrichmentNotification)
router.post("/apienrichment/notify/upload",upload.single('file'),uploadNotifyAttachment)
// download file by given path
router.get("/apienrichment/notify/download",downloadNotifyAttachment)
router.post("/apienrichment/notify/send",sendEnrichmentNotification)

// dummy data routes
router.route("/apienrichmentdummy").get(getEnrichmentRequestDummy)
router.route("/apienrichmentdummy/auditLog").get(getEnrichmentAuditLogDummy)

export default router;
