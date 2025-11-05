import { Router } from "express";
import { createGas_station, DelGas_station, FindGas_station, GetBranches_of_gas_station, GetGas_station, GetOneGas_station, PatchGas_station } from "../controllers/gas_station.controller.js";

const router=Router()

router.get("/",GetGas_station)
router.get("/find",FindGas_station)
router.get("/find_stations",GetBranches_of_gas_station)
router.get("/:id",GetOneGas_station)
router.post("/",createGas_station)
router.patch("/:id",PatchGas_station)
router.delete("/:id",DelGas_station)

export default router