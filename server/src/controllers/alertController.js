import Alert from "../models/alertModel.js";

export const resolveAlert = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: "Alert not found" });
    }

    alert.resolved = true;

    await alert.save();

    res.json({
      message: "Alert resolved successfully",
      alert,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate("vehicle")
      .populate("trip")
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
