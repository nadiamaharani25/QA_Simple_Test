import express from "express";
import db from "../db.js";

const router = express.Router();

// ✅ Get all products with optional pagination
router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page - 1) * limit;

  db.query(
    "SELECT * FROM products LIMIT ? OFFSET ?",
    [limit, offset],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });

      db.query("SELECT COUNT(*) as total FROM products", (err2, countResult) => {
        if (err2) return res.status(500).json({ error: err2 });

        res.json({
          data: results,
          page,
          limit,
          total: countResult[0].total,
        });
      });
    }
  );
});

// ✅ Get product by ID
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM products WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0] || {});
  });
});

// ✅ Create product
router.post("/", (req, res) => {
  const { name, price } = req.body;
  db.query("INSERT INTO products (name, price) VALUES (?, ?)", [name, price], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, name, price });
  });
});

// ✅ Update product
router.put("/:id", (req, res) => {
  const { name, price } = req.body;
  db.query("UPDATE products SET name=?, price=? WHERE id=?", [name, price, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "✅ Product updated" });
  });
});

// ✅ Delete product
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "🗑️ Product deleted" });
  });
});

export default router;
