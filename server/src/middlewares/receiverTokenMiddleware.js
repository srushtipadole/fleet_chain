import Receiver from "../models/receiverModel.js";

const receiverTokenMiddleware = async (req, res, next) => {
  const { shipmentId } = req.params;
  const { token } = req.query;

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  const receiver = await Receiver.findOne({
    shipment: shipmentId,
    token,
    expiresAt: { $gt: new Date() },
  });

  if (!receiver) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }

  req.receiver = receiver;
  next();
};

export default receiverTokenMiddleware;
