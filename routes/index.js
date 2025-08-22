import { Router } from "express"
import fuel_types_router from "./fuel_types.routes.js"
import gas_station_router from "./gas_station.routes.js"
import gas_station_branches_router from "./gas_station_branch.routes.js"
import gas_station_fuel_types from "./gas_station_fuel_type.routes.js"

const router=Router()

router.use("/fuel_types",fuel_types_router)
router.use("/gas_stations",gas_station_router)
router.use("/gas_station_branches",gas_station_branches_router)
router.use("/gas_station_fuel_types",gas_station_fuel_types)

export default router