// // Controllers/searchProduct.js
// const Product = require("../Model/product");

// const searchProducts = async (req, res) => {
//   try {
//     const query = req.query.q || "";

//     if (!query.trim()) {
//       return res.json([]);
//     }

//     const products = await Product.find({
//       $or: [
//         { name: { $regex: query, $options: "i" } },
//         { description: { $regex: query, $options: "i" } }
//       ]
//     });

//     res.json(products);
//   } catch (err) {
//     console.error(" Error in searchProducts:", err.message);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// module.exports = { searchProducts };
