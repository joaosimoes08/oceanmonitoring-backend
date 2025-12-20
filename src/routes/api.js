const express = require('express');
const exampleRoute = require('./v1/example.route');
const userRoute = require('./v1/user.route');
const testRoute = require('./v1/test.route');
const buoyRoute = require('./v1/buoy.route');
const logsRoute = require('./v1/logs.route');
const alertRulesRoute = require('./v1/alertRules.route');
const alertsRoute = require('./v1/alerts.route');

const router = express.Router();

router.use('/v1/example', exampleRoute);
router.use('/v1/users', userRoute);
router.use('/v1/test', testRoute);
router.use('/v1/buoys', buoyRoute);
router.use('/v1/logs', logsRoute);
router.use('/v1/alert-rules', alertRulesRoute);
router.use('/v1/alerts', alertsRoute);

module.exports = router;
