const express = require('express');
const passport = require('passport');
const router = express.Router()
const {setRedirectURL, callback} = require("./auth.controllers")

router.get("/callback", callback)

router.get(
    '/login',
    setRedirectURL
);

module.exports = router