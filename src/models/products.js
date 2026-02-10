import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier" },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  retailPrice: { type: Number, required: true },
  wholesalePrice: Number,
});

export default mongoose.model("Product", ProductSchema);
