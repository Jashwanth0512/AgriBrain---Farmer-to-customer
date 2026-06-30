const Farm = require("../models/Farm");

exports.createFarm = async (req, res) => {
  try {
    const farm = await Farm.create({ ...req.body, farmerId: req.user.id });
    res.status(201).json({ success: true, data: farm });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyFarms = async (req, res) => {
  try {
    const farms = await Farm.find({ farmerId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: farms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateFarm = async (req, res) => {
  try {
    const farm = await Farm.findOneAndUpdate(
      { _id: req.params.id, farmerId: req.user.id },
      req.body,
      { new: true }
    );
    if (!farm) return res.status(404).json({ success: false, message: "Farm not found" });
    res.json({ success: true, data: farm });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteFarm = async (req, res) => {
  try {
    const farm = await Farm.findOneAndDelete({ _id: req.params.id, farmerId: req.user.id });
    if (!farm) return res.status(404).json({ success: false, message: "Farm not found" });
    res.json({ success: true, message: "Farm deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
