import express from "express"
import { createProduct, getProducts,getProductsById} from "../controller/productControllers.js"

const productsRoutes = express.Router()

productsRoutes.get("/", getProducts)
productsRoutes.post("/", createProduct)
productsRoutes.get("/:id",getProductsById)

export default productsRoutes