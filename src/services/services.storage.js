const ImageKit = require("@imagekit/nodejs")


const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function ImageKitUpload(file) {
    try {
        const result = await client.files.upload({
            file: file.toString('base64'),
            fileName: "Musics",
            folder: "Spoify/musics"
        })

        return result
    } catch (error) {
        console.log(`Something went wrong while uploading ${error}`)
    }
}

module.exports = ImageKitUpload ;