async function createCategory(req,res) {
    
const {name,description}=req.body;

const category = await category.create({

    name,
    description,
});

res.json({

    message:"Category created successfully",
    category,
})

}
