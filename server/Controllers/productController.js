const Product = require("../Model/product");


 const createProduct = async (req, res) => {
  try {
    const sellerId = req.user._id;
    const {
      name,
      description,
      price,
      stock,
      category,
      subcategory,
      variants,
    } = req.body;

    // Parse variants safely (in case it's a JSON string)
    let parsedVariants = [];
    if (variants) {
      try {
        parsedVariants = typeof variants === "string" ? JSON.parse(variants) : variants;
      } catch (err) {
        return res.status(400).json({ success: false, message: "Invalid variant format" });
      }
    }

    // Handle uploaded images (via Multer)
    const images = req.files?.map((file) => file.path) || [];

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
      subcategory,
      variants: parsedVariants,
      images,
      seller: sellerId,
    });

    res.status(201).json({ success: true, product });
  } catch (error) {
    console.error(" Error creating product:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name")
      .populate("subcategory", "name")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category", "name")
      .populate("subcategory", "name");

    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const getSellerProducts = async (req, res) => {
  try {
    const sellerId = req.user._id;

    const products = await Product.find({ seller: sellerId })
      .populate("category", "name")
      .populate("subcategory", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



// ✅ Update Product
const updateProduct = async (req, res) => {
  try {
    const sellerId = req.user._id;
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, seller: sellerId }, // restrict to seller
      req.body,
      { new: true }
    );

    if (!product)
      return res.status(404).json({ success: false, message: "Product not found or not authorized" });

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};




// ✅ Delete Product
const deleteProduct = async (req, res) => {
  try {
    const sellerId = req.user._id;
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      seller: sellerId,
    });

    if (!product)
      return res.status(404).json({ success: false, message: "Product not found or not authorized" });

    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};















module.exports = { createProduct, getAllProducts, getProductById ,updateProduct,deleteProduct,getSellerProducts};
