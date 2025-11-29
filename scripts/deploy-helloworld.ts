import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Starting HelloWorld deployment...");

  // Get the contract factory
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  
  // Deploy with constructor parameter
  const initialMessage = "Hello from the blockchain!";
  const helloWorld = await HelloWorld.deploy(initialMessage);
  
  // Wait for deployment to complete
  await helloWorld.waitForDeployment();
  
  // Get the deployed contract address
  const contractAddress = await helloWorld.getAddress();
  
  console.log(`✅ HelloWorld deployed to: ${contractAddress}`);
  console.log(`📝 Initial message: "${initialMessage}"`);
  
  // Test reading the message
  const currentMessage = await helloWorld.message();
  console.log(`🔍 Current message from contract: "${currentMessage}"`);
  
  // Test the getMessageLength function
  const messageLength = await helloWorld.getMessageLength();
  console.log(`📏 Message length: ${messageLength} characters`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
