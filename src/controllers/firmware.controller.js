const db = require('../lib/db');
const fs = require('fs');
const path = require('path');

const getFirmware = async (req, res) => {
    try {
        const buoyId = req.query.buoy_id || (req.body && req.body.buoy_id);

        let queryStr = 'SELECT * FROM firmware ORDER BY id DESC';
        let queryParams = [];

        if (buoyId) {
            queryStr = 'SELECT * FROM firmware WHERE buoy_id = $1 ORDER BY id DESC';
            queryParams = [buoyId];
        }

        const result = await db.query(queryStr, queryParams);

        res.json(result.rows);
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
        const existingResult = await db.query('SELECT id FROM firmware WHERE buoy_id = $1', [payload.buoy_id]);
        const existingRecords = existingResult.rows;

        let firmwareData;
        if (existingRecords && existingRecords.length > 0) {
            // Pick the first one to update
            const idToUpdate = existingRecords[0].id;

            // If there are duplicates, delete the others to enforce one-per-buoy
            if (existingRecords.length > 1) {
                const idsToDelete = existingRecords.slice(1).map(r => r.id);
                console.warn(`Cleaned up ${idsToDelete.length} duplicate firmware records for buoy ${payload.buoy_id}`);
                await db.query('DELETE FROM firmware WHERE id = ANY($1)', [idsToDelete]);
            }

            // Update existing record
            const { text, values } = db.updateQuery('firmware', payload, 'id', idToUpdate);
            const updateResult = await db.query(text, values);
            firmwareData = updateResult.rows[0];
        } else {
            // Insert new record
            const { text, values } = db.insertQuery('firmware', payload);
            const insertResult = await db.query(text, values);
            firmwareData = insertResult.rows[0];
        }

        // 2. Insert into firmware_release_history
        const historyPayload = {
            buoy_id: payload.buoy_id,
            version: payload.version,
            date: new Date().toISOString()
        };

        try {
            const { text, values } = db.insertQuery('firmware_release_history', historyPayload);
            await db.query(text, values);
        } catch (historyError) {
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
