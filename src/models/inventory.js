import mongoose from "mongoose";

const InventorySchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
    unique: true,
  },
  quantityInStock: { type: Number, default: 0 },
});

export default mongoose.model("Inventory", InventorySchema);
