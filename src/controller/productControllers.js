
import Product from "../models/productmodel.js";

async function createProduct(req,res) {
    const {name,price,discountPrice,description,stock,image}=req.body;
const products = await Product.create({

    name,
    price,
    discountPrice,
    description,
    stock,
    image
});
res.json({

    message:"products create succesfully",
    products,
})

}

async function getProducts(req,res) {
    const products = await Product.find();
    res.json({

        message:"products fetched successfully",
        products,
    })
    
}

async function getProductsById(req,res) {

    const {id} = req.params
   const products = await Product.findOne({_id:id});
   res.json({
    message:"get the products",
    products })

    
}

// async function model(req,res) {
//     c
    
// }
export {createProduct,getProducts,getProductsById}