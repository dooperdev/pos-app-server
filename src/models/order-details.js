import mongoose from "mongoose";

const OrderDetailSchema = new mongoose.Schema(
  {
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SalesTransaction",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    discountType: {
      type: String,
      enum: ["₱", "%"],
      default: "₱",
    },
  },
  { toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

OrderDetailSchema.virtual("subtotal").get(function () {
  let total = this.quantity * this.unitPrice;

  if (this.discountType === "%") {
    total -= total * (this.discount / 100);
  } else {
    total -= this.discount;
  }

  return Math.max(total, 0);
});

export default mongoose.model("OrderDetail", OrderDetailSchema);
