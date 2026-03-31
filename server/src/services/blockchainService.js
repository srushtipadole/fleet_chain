import { ethers } from "ethers";

const RPC_URL = "https://rpc-amoy.polygon.technology";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// Your deployed contract address
const CONTRACT_ADDRESS = "0xfb7eFd68c8074F0E8c90cD8D3Fd97Bb9C4C2bfda";

// ABI (only the function we need)
const ABI = ["function storeRecord(string shipmentId, string dataHash) public"];

export const storeShipmentHash = async (shipmentId, hash) => {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

    const tx = await contract.storeRecord(shipmentId, hash);

    await tx.wait();

    console.log("Shipment stored on blockchain:", tx.hash);

    return tx.hash;
  } catch (error) {
    console.error("Blockchain error:", error);
  }
};

export const verifyShipmentHash = async (shipmentId, localHash) => {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URL);

    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ["function getRecord(string shipmentId) view returns (string, uint256)"],
      provider,
    );

    const [storedHash] = await contract.getRecord(shipmentId);

    return storedHash === localHash;
  } catch (error) {
    console.error("Verification error:", error);
    return false;
  }
};
