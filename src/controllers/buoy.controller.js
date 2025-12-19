const supabase = require('../lib/supabase');

const getBuoys = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('buoys')
            .select('*');

        if (error) {
            throw error;
        }

        res.json(data);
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
            const { data, error } = await supabase
                .from('buoys')
                .update(payload)
                .eq('id', id)
                .select();

            if (error) {
                throw error;
            }

            if (!data || data.length === 0) {
                return res.status(404).json({ message: 'Buoy not found' });
            }

            return res.json({
                message: 'Buoy updated successfully',
                data: data[0]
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
        const { data, error } = await supabase
            .from('buoys')
            .insert([payload])
            .select();

        if (error) {
            throw error;
        }

        res.json({
            message: 'Buoy created successfully',
            data: data[0]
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
        const { error } = await supabase
            .from('buoys')
            .delete()
            .eq('id', id);

        if (error) {
            throw error;
        }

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
