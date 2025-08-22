import { Router } from "express";
import { createGas_station, DelGas_station, GetGas_station, GetOneGas_station, PatchGas_station } from "../controllers/gas_station.controller.js";

const router=Router()

router.get("/",GetGas_station)
router.get("/:id",GetOneGas_station)
router.post("/",createGas_station)
router.patch("/:id",PatchGas_station)
router.delete("/:id",DelGas_station)

export default router