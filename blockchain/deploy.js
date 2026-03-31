import { ethers } from "ethers";
import fs from "fs";

const RPC_URL = "https://rpc-amoy.polygon.technology";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  const artifact = JSON.parse(
    fs.readFileSync("./artifacts/contracts/SupplyChain.sol/SupplyChain.json"),
  );

  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    wallet,
  );

  console.log("Deploying contract...");
  const contract = await factory.deploy();

  await contract.waitForDeployment();

  console.log("Contract deployed at:", await contract.getAddress());
}

main().catch(console.error);
