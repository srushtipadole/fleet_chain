import Vehicle from "../models/vehicleModel.js";
import User from "../models/userModel.js";

// Create Vehicle
export const createVehicle = async (req, res) => {
  try {
    const { vehicleNumber, deviceKey } = req.body;

    const vehicle = await Vehicle.create({
      vehicleNumber,
      deviceKey,
    });

    res.json({
      message: "Vehicle created successfully",
      vehicle,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get All Vehicles
export const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate("driver");

    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get Single Vehicle
export const getVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate("driver");

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Assign Driver to Vehicle
export const assignDriver = async (req, res) => {
  try {
    const { driverId } = req.body;

    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    const driver = await User.findById(driverId);
    if (!driver || driver.role !== "DRIVER") {
      return res.status(400).json({ message: "Invalid driver" });
    }

    vehicle.driver = driverId;

    await vehicle.save();

    res.json({
      message: "Driver assigned successfully",
      vehicle,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Remove Driver From Vehicle
export const removeDriver = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    vehicle.driver = null;

    await vehicle.save();

    res.json({
      message: "Driver removed from vehicle",
      vehicle,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const assignDriverToVehicle = async (req, res) => {
  try {
    const { vehicleId } = req.params;
    const { driverId } = req.body;

    // check vehicle
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    // check driver
    const driver = await User.findById(driverId);
    if (!driver || driver.role !== "DRIVER") {
      return res.status(400).json({ message: "Invalid driver" });
    }

    const existingVehicle = await Vehicle.findOne({ driver: driverId });

    if (existingVehicle) {
      return res.status(400).json({
        message: "Driver already assigned to another vehicle",
      });
    }

    // assign driver
    vehicle.driver = driverId;

    await vehicle.save();

    res.json({
      message: "Driver assigned to vehicle successfully",
      vehicle,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
