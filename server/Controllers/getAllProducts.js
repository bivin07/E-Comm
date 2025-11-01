const Product = require("../Model/product");

const getAllProducts = async (req,res)=>{
    try{

    const { subCategoryId } = req.query; 

        let filter = {};
    if (subCategoryId) {
      filter.subCategoryId = subCategoryId;
    }

        const products = await Product.find(filter)
         .populate("subCategoryId","name")
         .sort({createdAt:-1})
    res.status(200).json({products})
    }catch(err){        
console.error("get all products error",err)
res.status(500).json({message:"server error"})

    }  
}





const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate("subCategoryId");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}


module.exports ={getAllProducts,getProductById}