const jwt = require('jsonwebtoken')


const authArtist = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: "UnAuthorize" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if (decoded.role !== "artist") {
            return res.status(401).json({ message: "You don't have access" })
        }
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({ message: "UnAuthorize" })

    }
}



const authUser = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: "UnAuthorize" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if (decoded.role !== "user" && decoded.role !== "artist") {
            return res.status(401).json({ message: "You don't have access" })
        }
        next()
    } catch (error) {
        return res.status(401).json({ message: "UnAuthorize" })

    }
}

module.exports = { authArtist, authUser }