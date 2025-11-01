const product = require("../Model/product");

const updateProduct = async (req,res)=>{
    try{ 

        const {id} =req.params
        const updateData = req.body
        const updateProduct = await product.findByIdAndUpdate(id,updateData,{
            new :true,
        })
if(!updateProduct){
    return res.status(400).json({message:"Product not found"})
} 

res.status(200).json({
    message:"product update sucessfully"
}) 
    }catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
}
} 

module.exports ={updateProduct}