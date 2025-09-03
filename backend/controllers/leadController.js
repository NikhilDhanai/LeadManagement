const Lead = require("../models/lead");

exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ success: false, error: "Email already exists" });
    }
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find();
    res.status(200).json({ success: true, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
