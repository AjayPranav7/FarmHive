import express from "express";
const router = express.Router();

// Dummy database array (Replace with actual database logic)
let residencies = [];

router.post("/create", (req, res) => {
  const { title, description, landsize, contracttime, profitpercentage } = req.body;

  if (!title || !description || !landsize) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Create a new residency object
  const newResidency = {
    id: residencies.length + 1,
    title,
    description,
    landsize,
    contracttime,
    profitpercentage,
  };

  residencies.push(newResidency);
  res.status(201).json({ success: true, message: "Residency created", data: newResidency });
});

export default router;
