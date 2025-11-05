import { Router } from "express";
import { createGas_station_fuel_type, DelGas_station_fuel_type, FindGas_station_fuel_type, GetGas_station_fuel_type, GetOneGas_station_fuel_type, PatchGas_station_fuel_type } from "../controllers/gas_station_fuel_type.controller.js";

const router=Router()

router.get("/",GetGas_station_fuel_type)
router.get("/find",FindGas_station_fuel_type)
router.get("/:id",GetOneGas_station_fuel_type)
router.post("/",createGas_station_fuel_type)
router.patch("/:id",PatchGas_station_fuel_type)
router.delete("/:id",DelGas_station_fuel_type)

export default router