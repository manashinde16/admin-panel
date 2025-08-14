import express from "express";
import pool from "../db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      customer_name,
      invoice_date,
      phone_number,
      product_type,
      product_size,
      product_quantity,
      price,
      subscription_plan,
      payment_method,
      payment_status,
    } = req.body;
    const [result] = await pool.query(
      `INSERT INTO invoices (customer_name, invoice_date, phone_number, product_type, product_size, product_quantity, price, subscription_plan, payment_method, payment_status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        customer_name,
        invoice_date,
        phone_number,
        product_type,
        product_size,
        product_quantity,
        price,
        subscription_plan,
        payment_method,
        payment_status,
      ]
    );
    res
      .status(201)
      .json({ id: result.insertId, message: "Invoice created successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const [rows] = await pool.query(`SELECT * FROM invoices LIMIT ? OFFSET ?`, [
      limit,
      offset,
    ]);
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) as total FROM invoices`
    );

    res.json({
      data: rows,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(`SELECT * FROM invoices WHERE id = ?`, [
      id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [result] = await pool.query(`UPDATE invoices SET ? WHERE id = ?`, [
      updates,
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    res.json({ message: "Invoice updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query(`DELETE FROM invoices WHERE id = ?`, [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    res.json({ message: "Invoice deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
