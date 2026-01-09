var express = require('express');
var router = express.Router();

router.get("/mahasiswa", function (req, res, next) {
    res.render("mahasiswa_view", {
        nama: "rizki",
        kelas: "4IA04",
        alamat: "sigli"
    });
});

module.exports = router;