const mongoose = require("mongoose");

const farmSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    farmName: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    farmSize: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      enum: ["Acres", "Hectares"],
      default: "Acres",
    },
    soilType: {
      type: String,
      required: true,
      trim: true,
    },
    irrigationType: {
      type: String,
      required: true,
      trim: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    cropSeason: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Farm", farmSchema);
