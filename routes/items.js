const express = require("express");
const mongoose = require("mongoose");
const Item = require("../models/Item");

const router = express.Router();

// GET: Menampilkan semua item
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });

    res.json({
      sukses: true,
      jumlah: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      sukses: false,
      pesan: error.message,
    });
  }
});

// GET: Menampilkan item berdasarkan ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        sukses: false,
        pesan: "ID tidak valid",
      });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        sukses: false,
        pesan: "Item tidak ditemukan",
      });
    }

    res.json({
      sukses: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      sukses: false,
      pesan: error.message,
    });
  }
});

// POST: Menambahkan item baru
router.post("/", async (req, res) => {
  try {
    const item = await Item.create(req.body);

    res.status(201).json({
      sukses: true,
      pesan: "Item berhasil ditambahkan",
      data: item,
    });
  } catch (error) {
    res.status(400).json({
      sukses: false,
      pesan: error.message,
    });
  }
});

// PUT: Mengubah item berdasarkan ID
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        sukses: false,
        pesan: "ID tidak valid",
      });
    }

    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        sukses: false,
        pesan: "Item tidak ditemukan",
      });
    }

    res.json({
      sukses: true,
      pesan: "Item berhasil diperbarui",
      data: item,
    });
  } catch (error) {
    res.status(400).json({
      sukses: false,
      pesan: error.message,
    });
  }
});

// DELETE: Menghapus item berdasarkan ID
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        sukses: false,
        pesan: "ID tidak valid",
      });
    }

    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        sukses: false,
        pesan: "Item tidak ditemukan",
      });
    }

    res.json({
      sukses: true,
      pesan: "Item berhasil dihapus",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      sukses: false,
      pesan: error.message,
    });
  }
});

module.exports = router;
