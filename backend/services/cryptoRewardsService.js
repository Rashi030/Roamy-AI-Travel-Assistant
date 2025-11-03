const { Web3 } = require('web3');

class CryptoRewardsService {
  constructor() {
    this.web3 = new Web3(process.env.ETHEREUM_RPC_URL || 'https://mainnet.infura.io/v3/your-project-id');
    this.contractAddress = process.env.REWARDS_CONTRACT_ADDRESS;
    this.privateKey = process.env.WALLET_PRIVATE_KEY;
  }

  async calculateReward(userId, action, metadata = {}) {
    const rewardRates = {
      photo_upload: 10, // 10 tokens
      review_post: 15,  // 15 tokens
      tip_share: 20,    // 20 tokens
      engagement: 5,     // 5 tokens per like/comment
      game_completion: 25, // 25 tokens
      expense_tracking: 8  // 8 tokens
    };

    const baseReward = rewardRates[action] || 5;
    let multiplier = 1;

    // Engagement multiplier
    if (metadata.likes > 10) multiplier += 0.5;
    if (metadata.shares > 5) multiplier += 0.3;
    if (metadata.comments > 3) multiplier += 0.2;

    // Quality multiplier based on content
    if (metadata.hasLocation) multiplier += 0.2;
    if (metadata.hasDescription) multiplier += 0.1;
    if (metadata.isPublic) multiplier += 0.3;

    const finalReward = Math.floor(baseReward * multiplier);
    
    return {
      amount: finalReward,
      multiplier: multiplier,
      reason: `Reward for ${action} with ${multiplier}x multiplier`
    };
  }

  async distributeReward(userId, amount, tokenType = 'TRAVEL') {
    try {
      // In a real implementation, this would interact with a smart contract
      // For now, we'll simulate the transaction
      const transactionHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      
      return {
        success: true,
        transactionHash: transactionHash,
        amount: amount,
        tokenType: tokenType
      };
    } catch (error) {
      console.error('Reward distribution error:', error);
      return {
        success: false,
        message: 'Failed to distribute reward'
      };
    }
  }

  async getUserBalance(userId) {
    try {
      // This would query the blockchain for actual token balance
      // For now, return a mock balance
      return {
        success: true,
        balance: {
          TRAVEL: 150.5,
          ETH: 0.02,
          USD: 25.30
        }
      };
    } catch (error) {
      console.error('Balance query error:', error);
      return {
        success: false,
        message: 'Unable to fetch balance'
      };
    }
  }

  async getRewardHistory(userId, limit = 20) {
    try {
      // This would query the database for reward history
      return {
        success: true,
        history: [
          {
            date: new Date(),
            type: 'photo_upload',
            amount: 10,
            tokenType: 'TRAVEL',
            description: 'Uploaded travel photo'
          }
        ]
      };
    } catch (error) {
      console.error('Reward history error:', error);
      return {
        success: false,
        message: 'Unable to fetch reward history'
      };
    }
  }
}

module.exports = new CryptoRewardsService();

