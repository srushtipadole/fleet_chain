import hre from "hardhat";

async function main() {
  const contract = await hre.viem.deployContract("SupplyChain");
  console.log("Contract deployed at:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
