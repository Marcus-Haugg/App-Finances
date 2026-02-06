const CategoryModel = require('../models/CategoryModel');

class CategoryController {
    static async index(req, res) {
        try {
            const categories = await CategoryModel.getAll();
            res.json(categories);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = CategoryController;
