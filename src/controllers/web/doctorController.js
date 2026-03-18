class DoctorController {
    constructor(doctorService) {
        this.doctorService = doctorService;
    }

    async listDoctors(req, res) {
        try {
            const doctors = await this.doctorService.getAllDoctors();
            res.render('user/doctorsList', { doctors });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }
}

module.exports = DoctorController;