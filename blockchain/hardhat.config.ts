import { defineConfig } from "hardhat/config";
import "dotenv/config";
import hardhatViem from "@nomicfoundation/hardhat-viem";

export default defineConfig({
  plugins: [hardhatViem],
  solidity: "0.8.28",
  networks: {
    amoy: {
      type: "http",
      chainType: "l1",
      url: process.env.AMOY_RPC_URL!,
      accounts: [process.env.PRIVATE_KEY!],
    },
  },
});
