const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const authenticate = require('../middleware/authenticate');

require('../db/conn');
const User = require('../model/userSchema');


// ================= REGISTER =================

router.post('/register', async (req, res) => {
    const { name, email, phone, password, cpassword } = req.body;

    if (!name || !email || !phone || !password || !cpassword) {
        return res.status(422).json({ error: "Please fill all fields properly" });
    }

    try {
        const userExist = await User.findOne({ email: email });

        if (userExist) {
            return res.status(422).json({ error: "Email already exists" });
        }

        if (password !== cpassword) {
            return res.status(422).json({ error: "Passwords do not match" });
        }

        const user = new User({ name, email, phone, password, cpassword });
        await user.save();

        res.status(201).json({ message: "User registered successfully" });

    } catch (err) {
        console.log(err);
    }
});


// ================= LOGIN =================

router.post('/Login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Please fill all fields" });
        }

        const userLogin = await User.findOne({ email: email });

        if (!userLogin) {
            return res.status(400).json({ error: "Invalid Credentials" });
        }

        const isMatch = await bcrypt.compare(password, userLogin.password);
        console.log("SECRET KEY:", process.env.SECRET_KEY);

        if (!isMatch) {
            return res.status(400).json({ error: "Invalid Credentials" });
        }

        const token = await userLogin.generateAuthToken();
        console.log("TOKEN:", token);

        res.cookie("jwtoken1", token, {
            httpOnly: true,
            expires: new Date(Date.now() + 25892000000)
        });

        res.status(200).json({ message: "Login Successful" });

    } catch (err) {
        console.log(err);
    }
});


// ================= PROTECTED ROUTES =================

router.get('/profile', authenticate, (req, res) => {
    res.json(req.rootUser);
});

router.get('/Findjobs', authenticate, (req, res) => {
    res.json(req.rootUser);
});

router.get('/FindFreelancer', authenticate, (req, res) => {
    res.json(req.rootUser);
});

router.get('/getdata', authenticate, (req, res) => {
    res.json(req.rootUser);
});

router.get('/Logout', (req, res) => {
    res.clearCookie('jwtoken1', { path: '/' });
    res.status(200).json({ message: "Logout Successful" });
});


// ================= EXPORT =================
module.exports = router;