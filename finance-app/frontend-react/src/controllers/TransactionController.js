import api from '../services/api';
import TransactionModel from '../models/TransactionModel';

class TransactionController {
    static async getAll() {
        // const response = await api.get('/transactions');
        // return response.data.map(item => new TransactionModel(item));
        return []; // Placeholder
    }
}

export default TransactionController;
