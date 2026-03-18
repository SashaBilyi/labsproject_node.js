const express = require('express');
const DoctorController = require('../controllers/web/doctorController');
const DoctorService = require('../services/doctorService');
const doctorRepo = require('../repositories/file/doctorRepo');

const doctorService = new DoctorService(doctorRepo);
const doctorController = new DoctorController(doctorService);

const router = express.Router();

router.get('/', (req, res) => doctorController.listDoctors(req, res));

module.exports = router;