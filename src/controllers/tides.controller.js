const db = require('../lib/db');

const getTides = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM tides ORDER BY timestamp DESC');
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching tides:', error.message);
        res.status(500).json({
            message: 'Failed to fetch tides',
            error: error.message,
        });
    }
};

const createTide = async (req, res) => {
    const payload = req.body || {};

    if (!payload.buoy_id || payload.height === undefined) {
        return res.status(400).json({ message: 'buoy_id and height are required' });
    }

    if (payload.type && !['high', 'low', 'normal'].includes(payload.type)) {
        return res.status(400).json({ message: 'Invalid type. Must be high, low, or normal' });
    }

    try {
        const { text, values } = db.insertQuery('tides', payload);
        const result = await db.query(text, values);

        res.status(201).json({
            message: 'Tide data created successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error creating tide data:', error.message);
        res.status(500).json({
            message: 'Failed to create tide data',
            error: error.message,
        });
    }
};

module.exports = {
    getTides,
    createTide
};
