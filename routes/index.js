import { Router } from "express"
import fuel_types_router from "./fuel_types.routes.js"

const router=Router()

router.use("/fuel_types",fuel_types_router)

export default router