import mongoose from "mongoose";

const SupplierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contactInfo: String,
});

export default mongoose.model("Supplier", SupplierSchema);
