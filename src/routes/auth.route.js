const express = require('express')
const authController = require('../controllers/auth.controller')
const routes = express.Router()

routes.post('/register', authController.register)
routes.post('/login', authController.Login)  
routes.get('/logout', authController.Logout)  

module.exports = routes