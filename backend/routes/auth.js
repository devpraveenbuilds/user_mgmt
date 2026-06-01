const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/login', (req, res) => {

    const { user_name, pass_word } = req.body;

    const sql = `
        SELECT * 
        FROM auth_user
        WHERE user_name = ? 
        AND pass_word = ?
    `;

    db.query(sql, [user_name, pass_word], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database Error'
            });
        }

        if (result.length > 0) {

            return res.json({
                success: true,
                message: 'Login Successful',
                user: result[0]
            });

        } else {

            return res.status(401).json({
                success: false,
                message: 'Invalid Username or Password'
            });

        }

    });

});

module.exports = router;