// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SupplyChain {

    struct Record {
        string dataHash;
        uint256 timestamp;
    }

    mapping(string => Record) public records;

    event RecordStored(string shipmentId, string dataHash);

    function storeRecord(string memory shipmentId, string memory dataHash) public {
        records[shipmentId] = Record(dataHash, block.timestamp);
        emit RecordStored(shipmentId, dataHash);
    }

    function getRecord(string memory shipmentId) public view returns (string memory, uint256) {
        Record memory record = records[shipmentId];
        return (record.dataHash, record.timestamp);
    }
}