import mongoose from "mongoose";

const SalesTransactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  transactionNumber: {
    type: String,
    required: true,
    unique: true,
  },
  transactionDate: {
    type: Date,
    default: Date.now,
  },
  totalAmount: { type: Number, required: true },
  paymentType: {
    type: String,
    enum: ["Cash", "GCash", "Split"],
    required: true,
  },
});

export default mongoose.model("SalesTransaction", SalesTransactionSchema);
