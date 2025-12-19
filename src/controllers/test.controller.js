const supabase = require('../lib/supabase');

const postTest = async (req, res) => {
    const { message } = req.body || {};
    const textToInsert = message || 'Hello';

    try {
        const { data, error } = await supabase
            .from('teste')
            .insert([
                { meow: textToInsert }
            ])
            .select();

        if (error) {
            throw error;
        }

        res.json({
            message: 'Data inserted successfully',
            data: data
        });
    } catch (error) {
        console.error('Error inserting data:', error.message);
        res.status(500).json({
            message: 'Failed to insert data',
            error: error.message,
        });
    }
};

const getTest = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('teste')
            .select('*');

        if (error) {
            throw error;
        }

        res.json(data);
    } catch (error) {
        console.error('Error fetching data:', error.message);
        res.status(500).json({
            message: 'Failed to fetch data',
            error: error.message,
        });
    }
};

module.exports = {
    postTest,
    getTest,
};
