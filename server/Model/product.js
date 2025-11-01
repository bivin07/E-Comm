const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
  color: { type: String },
  size: { type: String },
  sku: { type: String },
  stock: { type: Number, default: 0 },
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stock: {
      type: Number,
      default: 0,
    },
    images: [
      {
        type: String,
      },
    ],
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
    },
    variants: [variantSchema],
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
        required: true, // optional, for later
    },

        isApproved: { type: Boolean, default: false },


    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
