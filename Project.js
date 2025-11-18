const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["ongoing", "plots", "villas", "farm-land", "commercial", "residential"],
      required: true,
    },
    description: { type: String, required: true },
    location: { type: String, required: true },

    // Images array
    images: [{ type: String }],

    // Optional fields
    price: { type: String },
    status: { type: String, default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
