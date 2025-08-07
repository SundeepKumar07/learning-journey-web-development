const express = require("express");
const router = express.Router();
const controller = require("../controllers/contactController.js");
const validator = require("../validator/validator..js");
router.get('/', controller.getHome);
router.post('/add', validator.validate, controller.addContact);
router.get('/contacts', controller.getAllContacts);
router.get('/contacts/:name', controller.getSingleContact);
router.delete('/contacts/:name', controller.deleteContact);
router.put('/contacts/:name', controller.updateContact);

module.exports = router;