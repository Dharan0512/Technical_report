import express from "express"
import enrichmentRoutes from "../enrichment/enrichment.routes.js"
import projectRoutes from "../projects/projects.routes.js"
import auth from "../auth/auth.route.js"
// import controllers

//initiliaize router
const router = express.Router()

router.use('/apienrichment',enrichmentRoutes)
router.use('/projects', projectRoutes);
router.use('/auth', auth);
//partners
//customer onboarding
//ediDashboard
//apiDashboard
//projects
//reports

export default router;