import { Router } from "express";
import { createFuelType, DelFuelType, GetFuelType, GetOneFuelType, PatchFuelType } from "../controllers/fuel_types.controller.js";

const router=Router()

router.get("/",GetFuelType)
router.get("/:id",GetOneFuelType)
router.post("/",createFuelType)
router.patch("/:id",PatchFuelType)
router.delete("/:id",DelFuelType)

export default router