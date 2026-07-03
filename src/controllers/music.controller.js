const musicModel = require('../models/music.model')
const albumModel = require("../models/album.model")
const ImageKitUpload = require("../services/services.storage")

async function createMusic(req, res) {
    const title = req.body.title
    const file = req.file

    if (!title || !file) {
        return res.status(401).json({ message: "title and music is required !" })
    }

    const filebuffer = file.buffer

    const result = await ImageKitUpload(filebuffer)

    const music = await musicModel.create({
        uri: result.url,
        title: title,
        artist: req.user.id
    })

    res.status(201).json({ message: "Music Created ", "Music": music })
}


async function createAlbum(req, res) {
    const { title, musicId } = req.body

    if (!title || !musicId) {
        return res.status(401).json({ message: "Title and MusicId Required !" })
    }

    const album = await albumModel.create({
        title: title,
        musics: musicId,
        artist: req.user.id
    })

    res.status(201).json({ message: "Album created Successfully !", "Album": album })
}

async function getAllMusic(req, res) {
    const music = await musicModel.find()

    res.status(201).json({ message: "Music Fetched Successfully !", 'Music': music })
}

async function getAllAlbum(req, res) {
    const album = await albumModel.find()

    res.status(201).json({ message: "Album Fetched Successfully !", 'All Album': album })
}

async function getAlbumById(req, res) {
    const albumId = req.params.albumId
       
    const album = await albumModel.findById(albumId)

    res.status(201).json({ message: "Album Fetched Successfully !", 'Album': album })
}



module.exports = { createMusic, createAlbum, getAllMusic, getAllAlbum, getAlbumById }