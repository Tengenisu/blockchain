// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MyContract {
    address public owner;
    string[3] private allowed_currency = ["wei", "gwei", "ether"];
    mapping(address => uint256) public balanceOf;

    event ETHSent(address indexed recipient, uint256 amountInWei, string currencyType);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    // Reentrancy guard
    uint256 private unlocked = 1;
    modifier nonReentrant() {
        require(unlocked == 1, "ReentrancyGuard: reentrant call");
        unlocked = 0;
        _;
        unlocked = 1;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not the contract owner");
        _;
    }

    constructor(uint256 InitialSupply) payable {
        require(msg.sender == tx.origin, "Only EOA can deploy");
        owner = msg.sender;
        balanceOf[msg.sender] = InitialSupply;
    }

    function transferOwnership(address newOwner) public onlyOwner {
        require(newOwner != address(0), "New owner cannot be zero address");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    function isAllowedCurrencyType(string memory currency) private view returns (bool) {
        for (uint i = 0; i < allowed_currency.length; i++) {
            if (keccak256(abi.encodePacked(allowed_currency[i])) == keccak256(abi.encodePacked(currency))) {
                return true;
            }
        }
        return false;
    }

    function stringToUint(string memory s) public pure returns (uint) {
        bytes memory b = bytes(s);
        require(b.length > 0, "Input string is empty");
        require(b.length <= 78, "Input too large"); // Prevent overflow for uint256
        uint result = 0;
        for (uint i = 0; i < b.length; i++) {
            require(b[i] >= 0x30 && b[i] <= 0x39, "Invalid character in string");
            // Prevent leading zeros except for "0"
            if (i == 0 && b.length > 1) require(b[i] != 0x30, "Leading zeros not allowed");
            result = result * 10 + (uint8(b[i]) - 48);
        }
        return result;
    }

    function convertToWei(uint amount, string memory currencyType) private pure returns (uint) {
        require(amount > 0, "Amount must be greater than zero");
        require(
            keccak256(abi.encodePacked(currencyType)) == keccak256(abi.encodePacked("wei")) ||
            keccak256(abi.encodePacked(currencyType)) == keccak256(abi.encodePacked("gwei")) ||
            keccak256(abi.encodePacked(currencyType)) == keccak256(abi.encodePacked("ether")),
            "Invalid currency type"
        );
        if (keccak256(abi.encodePacked(currencyType)) == keccak256(abi.encodePacked("wei"))) {
            return amount;
        } else if (keccak256(abi.encodePacked(currencyType)) == keccak256(abi.encodePacked("gwei"))) {
            return amount * 1 gwei;
        } else if (keccak256(abi.encodePacked(currencyType)) == keccak256(abi.encodePacked("ether"))) {
            return amount * 1 ether;
        } else {
            revert("Invalid currency type");
        }
    }

    function sendETH(address payable recipient, string calldata amountStr, string calldata currencyType) public onlyOwner nonReentrant {
        require(isAllowedCurrencyType(currencyType), "Invalid currency type");
        require(recipient != address(0), "Recipient cannot be zero address");
        uint amount = stringToUint(amountStr);
        uint amountInWei = convertToWei(amount, currencyType);
        require(address(this).balance >= amountInWei, "Insufficient contract balance");
        (bool sent, ) = recipient.call{value: amountInWei}("");
        require(sent, "Failed to send Ether");
        emit ETHSent(recipient, amountInWei, currencyType);
    }

    receive() external payable {
    }

    function isOwner() public view returns (bool) {
        return msg.sender == owner;
    }

    function checkbalance() public view returns (uint) {
        return address(this).balance;
    }

    function addETH() external payable {
        // This function allows anyone to send ETH to the contract
    }

    function getOwner() public view returns (address) {
        return owner;
    }
}
