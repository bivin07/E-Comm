
const SubCategory = require("../Model/subCategory");
const Category = require("../Model/category");



const createSubCategory = async (req, res) => {
  try {
    const { name, description, categoryId } = req.body;

    const category = await Category.findById(categoryId);
    if (!category) return res.status(404).json({ message: "Parent category not found" });

    const existing = await SubCategory.findOne({ name, categoryId });
    if (existing) return res.status(400).json({ message: "Subcategory already exists in this category" });

    const subcategory = await SubCategory.create({ name, description, categoryId });
    res.status(201).json({ message: "Subcategory created", subcategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getSubCategories = async (req, res) => {
  try {
    const subcategories = await SubCategory.find()
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });
    res.json(subcategories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

  
const  getSubByCategoryId = async (req, res) => {
  try {
    const subcategories = await SubCategory.find({ categoryId: req.params.categoryId });
    res.json(subcategories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; 


const     updateSubCategory = async (req, res) => {
  try {
    const { name, description, categoryId } = req.body;

    const subcategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      { name, description, categoryId },
      { new: true }
    );

    res.json({ message: "Subcategory updated", subcategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const deleteSubCategory = async (req, res) => {
  try {
    await SubCategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Subcategory deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; 



module.exports ={createSubCategory,getSubCategories,getSubByCategoryId,updateSubCategory,deleteSubCategory}