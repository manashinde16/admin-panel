import express from "express";
import pool from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { mode, status } = req.query;
    let whereClauses = [];
    let values = [];

    if (mode) {
      whereClauses.push("mode = ?");
      values.push(mode);
    }
    if (status) {
      whereClauses.push("status = ?");
      values.push(status);
    }

    const whereSQL =
      whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

    const [rows] = await pool.query(
      `SELECT * FROM payments ${whereSQL} LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) as total FROM payments ${whereSQL}`,
      values
    );

    res.json({
      data: rows,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
