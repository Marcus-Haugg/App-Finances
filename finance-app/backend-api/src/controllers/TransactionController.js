const TransactionModel = require('../models/TransactionModel');

class TransactionController {
    static async index(req, res) {
        try {
            const transactions = await TransactionModel.getAll();
            res.json(transactions);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = TransactionController;
