const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    altPhone: String,
    email: {
      type: String,
      required: true,
      unique: true,
      match: /^\S+@\S+\.\S+$/,
    },
    altEmail: String,
    status: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Qualified",
        "Unqualified",
        "Follow-up",
        "Converted",
      ],
      default: "New",
    },
    qualification: {
      type: String,
      enum: [
        "High School",
        "Associate Degree",
        "Bachelor's Degree",
        "Master's Degree",
        "Doctorate",
        "PhD",
      ],
    },
    interestField: String,
    source: {
      type: String,
      enum: [
        "Website",
        "Referral",
        "Social Media",
        "Advertisement",
        "Cold Call",
        "Email Campaign",
      ],
    },
    assignedTo: String,
    jobInterest: String,
    state: String,
    city: String,
    passoutYear: Number,
    heardFrom: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Lead", leadSchema);
