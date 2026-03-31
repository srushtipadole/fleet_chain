import Maintenance from "../models/maintenanceModel.js";

export const getAllMaintenance = async (req, res) => {
  const list = await Maintenance.find()
    .populate("vehicle")
    .populate("alert")
    .populate("vendor");

  res.json(list);
};

export const assignVendor = async (req, res) => {
  const { vendorId } = req.body;

  const maintenance = await Maintenance.findById(req.params.id);
  const io = req.app.get("io");
  maintenance.vendor = vendorId;
  maintenance.status = "ASSIGNED";
  await maintenance.save();
  await createNotification({
    userId: vendorId,
    title: "Maintenance Assigned",
    message: "You have been assigned a maintenance task",
    type: "MAINTENANCE_ASSIGNED",
    io,
  });

  res.json({ message: "Vendor assigned" });
};
