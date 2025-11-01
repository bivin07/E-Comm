const Category = require("../Model/category")


const addCategory = async   (req,res)=>{
    try{
        const {name,description}=req.body
        const existingCategory = await Category.findOne({name})
        
        
if(existingCategory){
    return res.status(400).json({message:"Category already exists"})
}

const newCategory =  new Category({name,description})
await newCategory.save();

res.status(201).json({
    message:"Category added sucessfully",
    data: newCategory
})
    }catch(err){
console.log( "Add category error", err)
    }
} 





 const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch categories", error: err.message });
  }
};


const  updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    );
    res.json({ message: "Category updated", category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



module.exports ={addCategory,getCategories ,deleteCategory,updateCategory} 