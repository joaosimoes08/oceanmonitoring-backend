const fs = require('fs');
const path = require('path');

const LOGS_FILE_PATH = path.join(__dirname, '../data/logs.json');

// Ensure data directory exists
const ensureDataDir = () => {
    const dir = path.dirname(LOGS_FILE_PATH);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
};

const getLogs = (req, res) => {
    try {
        if (!fs.existsSync(LOGS_FILE_PATH)) {
            return res.status(200).json([]);
        }
        const data = fs.readFileSync(LOGS_FILE_PATH, 'utf8');
        const logs = JSON.parse(data);
        res.status(200).json(logs);
    } catch (error) {
        console.error('Error reading logs:', error);
        res.status(500).json({ error: 'Failed to retrieve logs' });
    }
};

const createLog = (req, res) => {
    try {
        ensureDataDir();
        let logs = [];
        if (fs.existsSync(LOGS_FILE_PATH)) {
            const data = fs.readFileSync(LOGS_FILE_PATH, 'utf8');
            try {
                logs = JSON.parse(data);
            } catch (e) {
                console.warn('Logs file existed but was invalid JSON, starting fresh.');
                logs = [];
            }
        }

        const { type, source, message } = req.body;

        if (!type || !source || !message) {
            return res.status(400).json({ error: 'Missing required fields: type, source, message' });
        }

        const newLog = {
            timestamp: new Date().toISOString(),
            type,
            source,
            message
        };

        logs.push(newLog);

        fs.writeFileSync(LOGS_FILE_PATH, JSON.stringify(logs, null, 2));

        res.status(201).json({ message: 'Log saved successfully', log: newLog });
    } catch (error) {
        console.error('Error saving log:', error);
        res.status(500).json({ error: 'Failed to save log' });
    }
};

module.exports = {
    getLogs,
    createLog
};
