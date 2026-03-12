import { Router } from "express";
import { specialtyController } from "./speciality.controller";

const router=Router();

router.post("/",specialtyController.createSpecialty)
router.get("/",specialtyController.getAllSpecialties)
router.delete("/:id",specialtyController.deleteSpecialties)


export const specialtyRouter=router;