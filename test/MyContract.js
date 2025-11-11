const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyContract", function () {
  let MyContract;
  let contract;
  let owner;
  let addr1;
  let addr2;
  const initialSupply = 1000000; // 1 million tokens

  beforeEach(async function () {
    // Get signers
    [owner, addr1, addr2] = await ethers.getSigners();
    
    // Deploy contract
    MyContract = await ethers.getContractFactory("MyContract");
    contract = await MyContract.deploy(initialSupply, { value: ethers.parseEther("100") }); // Fund contract with 100 ETH

  });

  const { expect } = require("chai");
  const { ethers } = require("hardhat");
  
  describe("MyContract", function () {
    let MyContract;
    let contract;
    let owner, addr1, addr2;
    let initialSupply;
  
    beforeEach(async function () {
      [owner, addr1, addr2] = await ethers.getSigners();
  
      MyContract = await ethers.getContractFactory("MyContract");
      initialSupply = ethers.parseUnits("1000", 18); // 1000 tokens with 18 decimals
  
      contract = await MyContract.deploy(initialSupply);
      await contract.waitForDeployment(); // Ensure deployment is complete
    });
  
    describe("Deployment", function () {
      it("Should set the right owner", async function () {
        expect(await contract.owner()).to.equal(owner.address);
      });
  
      it("Should assign the initial supply to the owner", async function () {
        expect(await contract.balanceOf(owner.address)).to.equal(initialSupply);
      });
  
      it("Should return 0 balance for other addresses", async function () {
        expect(await contract.balanceOf(addr1.address)).to.equal(0n);
        expect(await contract.balanceOf(addr2.address)).to.equal(0n);
      });
  
      it("Should return 0 Ether balance after deployment", async function () {
        const contract2 = await MyContract.deploy(initialSupply);
        await contract2.waitForDeployment(); // ✅ must wait before calling functions
        expect(await contract2.checkbalance()).to.equal(0n);
      });
    });
  });

  describe("Currency Type Validation", function () {
    it("Should revert for empty currency type", async function () {
      await expect(contract.get_user_currency_type("")).to.be.revertedWith("please enter correct currency type");
    });
    it("Should revert for invalid currency type", async function () {
      await expect(contract.get_user_currency_type("usd")).to.be.revertedWith("please enter correct currency type");
    });
    it("Should accept valid currency types", async function () {
      await expect(contract.get_user_currency_type("wei")).to.not.be.reverted;
      await expect(contract.get_user_currency_type("gewi")).to.not.be.reverted;
      await expect(contract.get_user_currency_type("ether")).to.not.be.reverted;
    });
  });

  describe("String to Uint Conversion", function () {
    it("Should convert valid string to uint", async function () {
      expect(await contract.stringToUint("12345")).to.equal(12345);
    });
    it("Should revert for invalid string input", async function () {
      await expect(contract.stringToUint("12a45")).to.be.revertedWith("Invalid character in string");
    });
  });

  describe("sendETH", function () {
    it("Should send correct amount in wei", async function () {
      const sendAmount = "1000000000000000000"; // 1 ether in wei
      const before = await ethers.provider.getBalance(addr1.address);
      await contract.sendETH(addr1.address, sendAmount, "wei");
      const afterBal = await ethers.provider.getBalance(addr1.address);
      expect(afterBal - before).to.equal(1000000000000000000n);
    });
    it("Should send correct amount in gwei", async function () {
      const sendAmount = "1000000"; // 1,000,000 gwei = 0.001 ether
      const before = await ethers.provider.getBalance(addr1.address);
      await contract.sendETH(addr1.address, sendAmount, "gewi");
      const afterBal = await ethers.provider.getBalance(addr1.address);
      expect(afterBal - before).to.equal(ethers.parseUnits(sendAmount, "gwei"));
    });
    it("Should send correct amount in ether", async function () {
      const sendAmount = "2";
      const before = await ethers.provider.getBalance(addr1.address);
      await contract.sendETH(addr1.address, sendAmount, "ether");
      const afterBal = await ethers.provider.getBalance(addr1.address);
      expect(afterBal - before).to.equal(ethers.parseEther(sendAmount));
    });
    it("Should revert if insufficient contract balance", async function () {
      await expect(contract.sendETH(addr1.address, "1000000000000000000000", "ether")).to.be.revertedWith("Insufficient contract balance");
    });
    it("Should revert for invalid currency type", async function () {
      await expect(contract.sendETH(addr1.address, "1", "usd")).to.be.revertedWith("please enter correct currency type");
    });
    it("Should revert for invalid amount string", async function () {
      await expect(contract.sendETH(addr1.address, "1a2b", "wei")).to.be.revertedWith("Invalid character in string");
    });
  });

  describe("Balance Functions", function () {
    it("Should return correct token balance for owner", async function () {
      const balance = await contract.balanceOf(owner.address);
      expect(balance).to.equal(initialSupply);
      console.log("Owner token balance is:", balance.toString());
    });

    it("Should return correct token balance for other addresses", async function () {
      const balance = await contract.balanceOf(addr1.address);
      expect(balance).to.equal(0);
      console.log("Address1 token balance is:", balance.toString());
    });
  });

  describe("Contract State", function () {
    it("Should have correct initial supply", async function () {
      const totalSupply = await contract.balanceOf(owner.address);
      expect(totalSupply).to.equal(initialSupply);
    });

    it("Should have correct owner address", async function () {
      const contractOwner = await contract.owner();
      expect(contractOwner).to.equal(owner.address);
    });
  });
});
