import { Router } from "express";
import { createFuelType, DelFuelType, FindFuel_type_by_name, GetBranchnames_by_fuel_id, Getcheepest_fuel_type, GetFuelType, GetFuelTypesfrom_proc, GetOneFuelType, PatchFuelType } from "../controllers/fuel_types.controller.js";

const router=Router()

router.get("/",GetFuelTypesfrom_proc)
router.get("/",GetFuelType)
router.get("/find",FindFuel_type_by_name)
router.get("/find_cheapest",Getcheepest_fuel_type)
router.get("/findbranches",GetBranchnames_by_fuel_id)
router.get("/:id",GetOneFuelType)
router.post("/",createFuelType)
router.patch("/:id",PatchFuelType)
router.delete("/:id",DelFuelType)

export default router