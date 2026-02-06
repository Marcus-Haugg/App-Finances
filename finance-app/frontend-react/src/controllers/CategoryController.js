import api from '../services/api';
import CategoryModel from '../models/CategoryModel';

class CategoryController {
    static async getAll() {
        // const response = await api.get('/categories');
        // return response.data.map(item => new CategoryModel(item));
        return []; // Placeholder
    }
}

export default CategoryController;
