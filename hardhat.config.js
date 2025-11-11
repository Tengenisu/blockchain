require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.28",
  networks: {
    ganache: {
      url: "http://127.0.0.1:8545",
      accounts: [
        "0xde1942d385178bfe5ad00c52926ea0ea77efce1dca81d4d3597b61ae39d91e44" // Replace with yours
      ]
    }
  }
};
