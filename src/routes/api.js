const express = require('express');

const userRoute = require('./v1/user.route');

const buoyRoute = require('./v1/buoy.route');
const logsRoute = require('./v1/logs.route');
const alertRulesRoute = require('./v1/alertRules.route');
const alertsRoute = require('./v1/alerts.route');
const energyReadingsRoute = require('./v1/energyReadings.route');
const waveDataRoute = require('./v1/waveData.route');
const tidesRoute = require('./v1/tides.route');
const firmwareRoute = require('./v1/firmware.route');

const router = express.Router();


router.use('/v1/users', userRoute);

router.use('/v1/buoys', buoyRoute);
router.use('/v1/logs', logsRoute);
router.use('/v1/alert-rules', alertRulesRoute);
router.use('/v1/alerts', alertsRoute);
router.use('/v1/energy_readings', energyReadingsRoute);
router.use('/v1/wave_data', waveDataRoute);
router.use('/v1/tides', tidesRoute);
router.use('/v1/firmware', firmwareRoute);

module.exports = router;
