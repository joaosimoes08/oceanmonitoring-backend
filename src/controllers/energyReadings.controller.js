const db = require('../lib/db');

const getEnergyReadings = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM energy_readings ORDER BY recorded_at DESC');
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching energy readings:', error.message);
        res.status(500).json({
            message: 'Failed to fetch energy readings',
            error: error.message,
        });
    }
};

const createEnergyReading = async (req, res) => {
    const payload = req.body || {};

    if (!payload.buoy_id) {
        return res.status(400).json({ message: 'buoy_id is required' });
    }

    try {
        const { text, values } = db.insertQuery('energy_readings', payload);
        const result = await db.query(text, values);

        res.status(201).json({
            message: 'Energy reading created successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error creating energy reading:', error.message);
        res.status(500).json({
            message: 'Failed to create energy reading',
            error: error.message,
        });
    }
};

module.exports = {
    getEnergyReadings,
    createEnergyReading
};
