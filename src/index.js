import express  from "express";
import connectdatabase from "./config/database.js";
import User from "./models/usermodel.js";
import productsRoutes from "./routes/productRoutes.js";

const app = express()
const port = 300

app.use(express.json());
// function getProducts(request,response){
// response.json({

//     name:"bags",
//     price:120,

// })

// }

// function getProfiles(request,response){

//     response.send("i am tahmid")
// }

// app.get("/products", getProducts)

// app.get("/profiles", getProfiles)

async function register(req,res) {
    
    const {name,email,password}=req.body;
    const user = await User.create({

        name,
        email,
        password

    })

    res.json({

        maessage:"user registered successfully",
        user,
    })

}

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

app.post("/register",register);
app.use("/products",productsRoutes)

connectdatabase()



app.listen(port,()=>{



    console.log(`
        
        server is runnig on port http://localhost:${port}
        `)
})