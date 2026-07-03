const userModel = require('../models/user.model')
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

async function register(req, res) {
    const { username, email, password, role = "user" } = req.body

    if (!username) {
        return res.status(401).json({ message: "UserName Required !" })
    }
    if (!email) {
        return res.status(401).json({ message: "Email Required !" })
    }
    if (!password) {
        return res.status(401).json({ message: "Password must be Required !" })
    }

    const existingUser = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (existingUser) {
        return res.status(401).json({ mesage: "Please Select Unique Username and Email !" })
    }

    const hashPassword = await bcrypt.hash(String(password), 10)

    const user = await userModel.create({
        username: username,
        email: email,
        password: hashPassword,
        role: role
    })

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET_KEY)

    res.cookie('token', token)

    res.status(201).json({ message: "Registration Successfull !", "User": user })


}


async function Login(req, res) {
    const { username, email, password } = req.body

    if (!username && !email) {
        return res.status(401).json({ message: "username or email required to Login !" })
    }

    if (!password) {
        return res.status(401).json({ message: "Password must be required to Login !" })
    }

    const user = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (!user) {
        return res.status(401).json({ message: "User Not Found !" })
    }

    const validatePassword = await bcrypt.compare(String(password), user.password)

    if (!validatePassword) {
        return res.status(401).json({ message: "Password Incorrect !" })

    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET_KEY)

    res.cookie('token', token)

    res.status(201).json({ message: "You are loggedIn", "user": user })
}

async function Logout(req, res) {
    res.clearCookie('token')
    res.status(201).json({ message: "You are LogOut" })

}


module.exports = { register, Login, Logout }