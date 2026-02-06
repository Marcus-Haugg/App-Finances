import api from '../services/api';
import ForecastModel from '../models/ForecastModel';

class ForecastController {
    static async get() {
        // const response = await api.get('/forecast');
        // return new ForecastModel(response.data);
        return new ForecastModel({ predictedBalance: 0 }); // Placeholder
    }
}

export default ForecastController;
