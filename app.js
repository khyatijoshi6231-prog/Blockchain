let provider;
let signer;
let contract;

// ✅ Replace with your deployed contract address
const contractAddress = "0x262DA436170Bcc604F5Df4E19f1C1f4f61dBD2Da";

// ✅ Replace with your contract ABI (from Remix)
const contractABI = [
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "creator",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "goal",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "deadline",
				"type": "uint256"
			}
		],
		"name": "CampaignCreated",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "campaignCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "campaigns",
		"outputs": [
			{
				"internalType": "address payable",
				"name": "creator",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "goal",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "deadline",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "raised",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "released",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "contribute",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "contributions",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_goal",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_duration",
				"type": "uint256"
			}
		],
		"name": "createCampaign",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "refund",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "releaseFunds",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];

async function connectWallet() {
    if (window.ethereum) {
        try {
            provider = new ethers.providers.Web3Provider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            signer = provider.getSigner();

            contract = new ethers.Contract(contractAddress, contractABI, signer);

            alert("Wallet Connected ✅");
        } catch (error) {
            console.error(error);
            alert("Connection Failed ❌");
        }
    } else {
        alert("Please install MetaMask!");
    }
}

// ✅ CONNECT BUTTON FIX
document.getElementById("connectWalletBtn").addEventListener("click", connectWallet);

// CREATE CAMPAIGN
async function createCampaign() {
    try {
        const goal = parseInt(document.getElementById("goal").value);
        const duration = parseInt(document.getElementById("duration").value);

        if (!goal || !duration) {
            alert("Enter valid values!");
            return;
        }

        const tx = await contract.createCampaign(goal, duration);
        await tx.wait();

        alert("Campaign Created Successfully ✅");
    } catch (error) {
        console.error(error);
        alert("Error creating campaign ❌");
    }
}

// CONTRIBUTE
async function contribute() {
    try {
        const id = parseInt(document.getElementById("campaignId").value);
        const amount = document.getElementById("amount").value;

        if (!amount) {
            alert("Enter amount!");
            return;
        }

        const tx = await contract.contribute(id, {
    value: ethers.BigNumber.from(amount)
});

        await tx.wait();

        alert("Contribution Successful ✅");
    } catch (error) {
        console.error(error);
        alert("Contribution Failed ❌");
    }
}

// RELEASE FUNDS
async function releaseFunds() {
    try {
        const id = parseInt(document.getElementById("actionId").value); // ✅ FIXED

        const tx = await contract.releaseFunds(id);
        await tx.wait();

        alert("Funds Released ✅");
    } catch (error) {
        console.error(error);
        alert("Release Failed ❌");
    }
}

// REFUND
async function refund() {
    try {
        const id = parseInt(document.getElementById("actionId").value); // ✅ FIXED

        const tx = await contract.refund(id);
        await tx.wait();

        alert("Refund Successful ✅");
    } catch (error) {
        console.error(error);
        alert("Refund Failed ❌");
    }
}