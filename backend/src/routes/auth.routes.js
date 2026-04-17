const express = require('express');
const router = express.Router();

router.post('/api/v1/signup', async(req, res) => {
    try {
        const { email } = req.body;

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists'})
        } 

        res.status(201).json({ message: 'User created successfully' })
    }  catch (error) {
    res.status(500).json({ message: 'Server error'})
    }
})

router.post('signin', (req, res) => {
    const { email } = req.body;

    if ( email === ''){
        return res.status(400).json({ message: 'Email is required'})
    }

    return res.status(200).json({ message: 'User signed in successfully'})
})

module.exports = router;