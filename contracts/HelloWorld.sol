// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract HelloWorld {
    string public message;
    
    constructor(string memory _initialMessage) {
    message = _initialMessage;
    }

    function updateMessage(string memory _newMessage) public {
        message = _newMessage;
    }

    function getMessageLength() public view returns (uint256) {
        return bytes(message).length;
    }
}

