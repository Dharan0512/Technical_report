import express from "express";
import { getRoadmapById, getRoadmapComments,addRoadmapComment,editRoadmapComment,extendRoadmap,updateRoadmapStatus,onholdRoadmapStatus,cancelRoadmapStatus} from "./roadmap.controllers";
const router = express.Router();

// Get roadmap id
router.get("/api/projects/roadmaps/show/:id",getRoadmapById)

// Get roadmap Comments
router.get("/api/projects/roadmaps/comments/:id",getRoadmapComments)

// Add roadmap Comments
router.post("/api/roadmaps/comments",addRoadmapComment)

// edit roadmap Comments
router.patch("/api/projects/roadmaps/comments/:id",editRoadmapComment)

// extend Roadmap
router.patch("/api/roadmaps/extends/:id",extendRoadmap)

// Update Roadmap
router.patch("/api/roadmaps/status/:id",updateRoadmapStatus)

// on-hold roadmap status
router.patch("/api/roadmaps/holds/:id",onholdRoadmapStatus)

// cancel roadmap Status
router.patch("/api/roadmaps/cancels/:id",cancelRoadmapStatus)

export default router;