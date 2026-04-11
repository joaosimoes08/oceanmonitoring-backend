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
    const rawPayload = req.body || {};

    if (!rawPayload.buoy_id) {
        return res.status(400).json({ message: 'buoy_id is required' });
    }

    try {
        const electromagnetic_power = Number(rawPayload.electromagnetic01 ?? 0) +
            Number(rawPayload.electromagnetic02 ?? 0) +
            Number(rawPayload.electromagnetic03 ?? 0);

        const piezoelectric_power = Number(rawPayload.piezoelectric01 ?? 0) +
            Number(rawPayload.piezoelectric02 ?? 0) +
            Number(rawPayload.piezoelectric03 ?? 0);

        const payload = {
            buoy_id: rawPayload.buoy_id,
            electromagnetic_power,
            piezoelectric_power,
            consumption: Number(rawPayload.consumption ?? 0)
        };

        if (rawPayload.recorded_at) {
            payload.recorded_at = rawPayload.recorded_at;
        }

        console.log(payload);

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
