import { Router } from "express";
import { specialtyRouter } from "../module/speciality/speciality.route";
import { AuthRoutes } from "../module/auth/auth.route";
const router=Router();


router.use("/specialties",specialtyRouter)
router.use("/auth",AuthRoutes)
export const IndexRoutes=router;
