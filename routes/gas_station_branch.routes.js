import { Router } from "express";
import { createGas_station_branch, DelGas_station_branch, FindGas_station_branch, GetGas_station_branch, GetOneGas_station_branch, PatchGas_station_branch } from "../controllers/gas_station_branch.controller.js";

const router=Router()

router.get("/",GetGas_station_branch)
router.get("/find",FindGas_station_branch)
router.get("/:id",GetOneGas_station_branch)
router.post("/",createGas_station_branch)
router.patch("/:id",PatchGas_station_branch)
router.delete("/:id",DelGas_station_branch)

export default router