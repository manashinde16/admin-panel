import express from "express";
import pool from "../db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      phone_number,
      address,
      password,
      assigned_area,
      issued_bottle_type,
      issued_bottle_quantity,
    } = req.body;
    const [result] = await pool.query(
      `INSERT INTO delivery_boys (name, email, phone_number, address, password, assigned_area, issued_bottle_type, issued_bottle_quantity)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone_number,
        address,
        password,
        assigned_area,
        issued_bottle_type,
        issued_bottle_quantity,
      ]
    );
    res.status(201).json({
      id: result.insertId,
      message: "Delivery boy added successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const [rows] = await pool.query(
      `SELECT * FROM delivery_boys LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) as total FROM delivery_boys`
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
    const [rows] = await pool.query(
      `SELECT * FROM delivery_boys WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Delivery boy not found" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`UPDATE delivery_boys SET ? WHERE id = ?`, [req.body, id]);
    res.json({ message: "Delivery boy updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM delivery_boys WHERE id = ?`, [id]);
    res.json({ message: "Delivery boy deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
