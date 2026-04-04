const db = require('../lib/db');

const getBuoys = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM buoys');
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching buoys:', error.message);
        res.status(500).json({
            message: 'Failed to fetch buoys',
            error: error.message,
        });
    }
};

const createOrUpdateBuoy = async (req, res) => {
    const { id, created_at, ...payload } = req.body || {};

    // If ID is provided, it's an update
    if (id) {
        if (Object.keys(payload).length === 0) {
            return res.status(400).json({ message: 'No updates provided' });
        }

        try {
            const { text, values } = db.updateQuery('buoys', payload, 'id', id);
            const result = await db.query(text, values);

            if (result.rowCount === 0) {
                return res.status(404).json({ message: 'Buoy not found' });
            }

            return res.json({
                message: 'Buoy updated successfully',
                data: result.rows[0]
            });
        } catch (error) {
            console.error('Error updating buoy:', error.message);
            return res.status(500).json({
                message: 'Failed to update buoy',
                error: error.message,
            });
        }
    }

    // If no ID, it's a creation
    try {
        const { text, values } = db.insertQuery('buoys', payload);
        const result = await db.query(text, values);

        res.json({
            message: 'Buoy created successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error creating buoy:', error.message);
        res.status(500).json({
            message: 'Failed to create buoy',
            error: error.message,
        });
    }
};

const deleteBuoy = async (req, res) => {
    const { id } = req.body || {};

    if (!id) {
        return res.status(400).json({ message: 'Buoy ID is required' });
    }

    try {
        await db.query('DELETE FROM buoys WHERE id = $1', [id]);

        res.json({ message: 'Buoy deleted successfully' });
    } catch (error) {
        console.error('Error deleting buoy:', error.message);
        res.status(500).json({
            message: 'Failed to delete buoy',
            error: error.message,
        });
    }
};

module.exports = {
    getBuoys,
    updateBuoy: createOrUpdateBuoy,
    deleteBuoy,
};
