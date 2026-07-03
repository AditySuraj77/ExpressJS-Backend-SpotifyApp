const express = require('express')
const musicController = require('../controllers/music.controller')
const routes = express.Router()
const authmiddleware = require("../middlewares/auth.middleware")
const multer = require('multer')

const upload = multer({storage:multer.memoryStorage()})

routes.post('/createMusic', authmiddleware.authArtist,upload.single('music'),musicController.createMusic)
routes.post('/createAlbum', authmiddleware.authArtist,upload.single('music'),musicController.createAlbum)
routes.get('/', authmiddleware.authUser, musicController.getAllMusic)
routes.get('/allAlbum', authmiddleware.authUser, musicController.getAllAlbum)
routes.get('/allAlbum/:albumId', authmiddleware.authUser, musicController.getAlbumById)
 

module.exports = routes