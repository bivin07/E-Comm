const express = require('express');



const { authMiddleware } = require('../Middleware/jwtauth');

const { checkRole } = require('../Middleware/checkRole');
const { addCategory, getCategories, deleteCategory, updateCategory } = require('../Controllers/categoryController');
const { createSubCategory,  deleteSubCategory, updateSubCategory, getSubByCategoryId, getSubCategories } = require('../Controllers/subCategoryController');
const { register, login } = require('../Controllers/userController');
const {  getAllProducts, updateProduct, getProductById, deleteProduct, getSellerProducts, createProduct } = require('../Controllers/productController');
const { default: upload } = require('../Middleware/multer');

const router = express.Router();




console.log({
  login,
  register,
  addCategory,
  getCategories,
  deleteCategory,
  updateCategory,
  createSubCategory,
  getSubByCategoryId,
  deleteSubCategory,
  updateSubCategory
});








router.post('/login',login) 


router.post('/register',register) 



router.get("/admin-only", authMiddleware, checkRole(["admin"]), (req, res) => {
  res.json({ message: "Admin access granted" });
});

// Only seller
router.get("/seller-only", authMiddleware, checkRole(["seller"]), (req, res) => {
  res.json({ message: "Seller access granted" });
});

// Only user
router.get("/user-only" ,authMiddleware ,checkRole(["user"]), (req, res) => {
  res.json({ message: "User access granted" });
});




//admin// 

router.post("/category", authMiddleware, checkRole(["admin"]), addCategory);
router.get("/categories", authMiddleware, checkRole(["admin", "seller"]), getCategories);
router.put("/updatecategories/:id", authMiddleware, checkRole(["admin"]), updateCategory);
router.delete("/category/:id", authMiddleware, checkRole(["admin"]), deleteCategory);

// Subcategory Routes
router.post("/subcategory", authMiddleware, checkRole(["admin"]), createSubCategory);
router.get("/subcategories", authMiddleware, checkRole(["admin", "seller"]), getSubCategories);


router.get("/subcategories/:categoryId", authMiddleware, checkRole(["admin", "seller"]),getSubByCategoryId );
router.delete("/subcategory/:id", authMiddleware, checkRole(["admin"]), deleteSubCategory);
router.put("/updatesubcategory/:id", authMiddleware, checkRole(["admin"]), updateSubCategory);


///p


router.post("/", authMiddleware, upload.array("images", 5), createProduct);

router.get("/my-products", authMiddleware, checkRole(["seller"]), getSellerProducts);
router.put("/product/:id", authMiddleware, checkRole(["seller"]), updateProduct);
router.delete("/product/:id", authMiddleware, checkRole(["seller"]), deleteProduct);

// ✅ Admin & User view
router.get("/products", getAllProducts);
router.get("/product/:id", getProductById);

















router.get('/ping', (req, res) => {
  res.send('pong');
});


module.exports = router; 



