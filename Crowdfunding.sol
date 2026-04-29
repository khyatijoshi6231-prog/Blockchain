// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Crowdfunding {

    struct Campaign {
        address payable creator;
        uint goal;
        uint deadline;
        uint raised;
        bool released;
    }

    mapping(uint => Campaign) public campaigns;
    uint public campaignCount;

    mapping(uint => mapping(address => uint)) public contributions;

    // ✅ ADDED EVENT (for tracking)
    event CampaignCreated(uint id, address creator, uint goal, uint deadline);

    // Create Campaign
    function createCampaign(uint _goal, uint _duration) public {
        require(_goal > 0, "Goal must be > 0");
        require(_duration > 0, "Duration must be > 0");

        campaignCount++;

        campaigns[campaignCount] = Campaign(
            payable(msg.sender),
            _goal,
            block.timestamp + _duration,
            0,
            false
        );

        // ✅ EMIT EVENT
        emit CampaignCreated(campaignCount, msg.sender, _goal, block.timestamp + _duration);
    }

    // Contribute
    function contribute(uint _id) public payable {
        require(_id > 0 && _id <= campaignCount, "Invalid campaign");
        require(msg.value > 0, "Send ETH");
        
        Campaign storage c = campaigns[_id];
        require(block.timestamp < c.deadline, "Deadline passed");

        c.raised += msg.value;
        contributions[_id][msg.sender] += msg.value;
    }

    // Release Funds
    function releaseFunds(uint _id) public {
        require(_id > 0 && _id <= campaignCount, "Invalid campaign");

        Campaign storage c = campaigns[_id];
        require(msg.sender == c.creator, "Only creator");
        require(c.raised >= c.goal, "Goal not met");
        require(!c.released, "Already released");

        c.released = true;
        (bool success, ) = c.creator.call{value: c.raised}("");
        require(success, "Transfer failed");
    }

    // Refund
    function refund(uint _id) public {
        require(_id > 0 && _id <= campaignCount, "Invalid campaign");

        Campaign storage c = campaigns[_id];
        require(block.timestamp > c.deadline, "Still active");
        require(c.raised < c.goal, "Goal met");

        uint amount = contributions[_id][msg.sender];
        require(amount > 0, "No contribution");

        contributions[_id][msg.sender] = 0;
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Refund failed");
    }
}

