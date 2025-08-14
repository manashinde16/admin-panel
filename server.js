import express from "express";
import dotenv from "dotenv";
import invoicesRoutes from "./routes/invoices.js";
import deliveryBoysRoutes from "./routes/deliveryBoys.js";
import paymentsRoutes from "./routes/payments.js";

dotenv.config();
const app = express();

app.use(express.json());

app.use("/api/invoices", invoicesRoutes);
app.use("/api/delivery-boys", deliveryBoysRoutes);
app.use("/api/payments", paymentsRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
