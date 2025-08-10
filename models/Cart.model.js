import mongoose from "mongoose";

const CartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],
    totalQuantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
  },
  { timestamps: true },
);

CartSchema.pre("save", async function (next) {
  this.totalQuantity = this.products.reduce(
    (acc, product) => acc + product.quantity,
    0,
  );
  next();
});

const Cart = mongoose.model("Cart", CartSchema);

export default Cart;
