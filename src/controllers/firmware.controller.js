const supabase = require('../lib/supabase');
const fs = require('fs');
const path = require('path');

const getFirmware = async (req, res) => {
    try {
        const buoyId = req.query.buoy_id || (req.body && req.body.buoy_id);

        let query = supabase
            .from('firmware')
            .select('*')
            .order('id', { ascending: false });

        if (buoyId) {
            query = query.eq('buoy_id', buoyId);
        }

        const { data, error } = await query;

        if (error) throw error;

        res.json(data);
    } catch (error) {
        console.error('Error fetching firmware:', error.message);
        res.status(500).json({
            message: 'Failed to fetch firmware',
            error: error.message,
        });
    }
};

const createFirmware = async (req, res) => {
    const payload = req.body || {};
    const file = req.file;

    const requiredFields = ['buoy_id', 'version'];
    const missing = requiredFields.filter(field => !payload[field]);

    if (missing.length > 0) {
        if (file) fs.unlinkSync(file.path); // Clean up uploaded file
        return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` });
    }

    if (!file) {
        return res.status(400).json({ message: 'File is required' });
    }

    try {
        // Create directory structure: src/data/firmware/[version]
        const firmwareDir = path.join(__dirname, '../data/firmware', payload.version);
        if (!fs.existsSync(firmwareDir)) {
            fs.mkdirSync(firmwareDir, { recursive: true });
        }

        const targetPath = path.join(firmwareDir, 'firmware.bin');
        fs.renameSync(file.path, targetPath);

        // Construct URL
        const PORT = process.env.PORT || 3001;
        const OTA_URL = process.env.OTA_URL || 'localhost';
        const downloadUrl = `http://${OTA_URL}:${PORT}/ota/${payload.version}/firmware.bin`;

        // Add URL to payload
        payload.url = downloadUrl;

        // 1. Check if firmware record exists for this buoy
        // We select ID to check for existence and duplicates
        const { data: existingRecords, error: fetchError } = await supabase
            .from('firmware')
            .select('id')
            .eq('buoy_id', payload.buoy_id);

        if (fetchError) throw fetchError;

        let firmwareData;
        if (existingRecords && existingRecords.length > 0) {
            // Pick the first one to update
            const idToUpdate = existingRecords[0].id;

            // If there are duplicates, delete the others to enforce one-per-buoy
            if (existingRecords.length > 1) {
                const idsToDelete = existingRecords.slice(1).map(r => r.id);
                console.warn(`Cleaned up ${idsToDelete.length} duplicate firmware records for buoy ${payload.buoy_id}`);
                // Use Promise.all if delete doesn't support array directly in this client version, 
                // but usually .in() works.
                await supabase.from('firmware').delete().in('id', idsToDelete);
            }

            // Update existing record
            const { data, error: updateError } = await supabase
                .from('firmware')
                .update(payload)
                .eq('id', idToUpdate)
                .select();

            if (updateError) throw updateError;
            firmwareData = data[0];
        } else {
            // Insert new record
            const { data, error: insertError } = await supabase
                .from('firmware')
                .insert([payload])
                .select();

            if (insertError) throw insertError;
            firmwareData = data[0];
        }

        // 2. Insert into firmware_release_history
        const historyPayload = {
            buoy_id: payload.buoy_id,
            version: payload.version,
            date: new Date().toISOString()
        };

        const { error: historyError } = await supabase
            .from('firmware_release_history')
            .insert([historyPayload]);

        if (historyError) {
            console.error('Error inserting into firmware_release_history:', historyError.message);
        }

        res.status(201).json({
            message: 'Firmware record processed successfully',
            data: firmwareData
        });
    } catch (error) {
        console.error('Error processing firmware record:', error.message);
        if (file && fs.existsSync(file.path)) fs.unlinkSync(file.path);

        res.status(500).json({
            message: 'Failed to process firmware record',
            error: error.message,
        });
    }
};

module.exports = {
    getFirmware,
    createFirmware
};
