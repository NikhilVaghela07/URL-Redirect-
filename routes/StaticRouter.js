const express = require('express');
const router = express.Router()

router.get("/", (Req, res) => {
    return res.render("home")
})

module.exports = router;