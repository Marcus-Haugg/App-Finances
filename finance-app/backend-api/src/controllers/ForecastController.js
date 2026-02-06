const ForecastService = require('../services/ForecastService');

class ForecastController {
    static async get(req, res) {
        try {
            const forecast = await ForecastService.calculate();
            res.json(forecast);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ForecastController;
