
const express = require('express');
const router = express.Router();

const db = require('../db');


// ==========================================
// GET ALL USERS
// ==========================================

router.get('/', (req, res) => {

    const sql = `
        SELECT
            user_id,
            user_name,
            email_id,
            mobile_no,
            rec_status
        FROM auth_user
    `;

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: 'Database Error'
            });
        }

        res.json({
            success: true,
            data: result
        });

    });

});


// ==========================================
// CREATE USER
// ==========================================

router.post('/create', (req, res) => {

    const {
        user_name,
        pass_word,
        email_id,
        mobile_no,
        rec_status
    } = req.body;

    const sql = `
        INSERT INTO auth_user
        (
            user_name,
            pass_word,
            email_id,
            mobile_no,
            rec_status
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            user_name,
            pass_word,
            email_id,
            mobile_no,
            rec_status
        ],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: 'Database Error'
                });
            }

            res.json({
                success: true,
                message: 'User Created Successfully'
            });

        }
    );

});


// ==========================================
// DASHBOARD COUNTS
// ==========================================

router.get('/dashboard-counts', (req, res) => {

    const sql = `
        SELECT

        COUNT(*) AS total_users,

        SUM(
            CASE
                WHEN rec_status = 'A'
                THEN 1
                ELSE 0
            END
        ) AS active_users,

        SUM(
            CASE
                WHEN rec_status = 'D'
                THEN 1
                ELSE 0
            END
        ) AS inactive_users

        FROM auth_user
    `;

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: 'Database Error'
            });
        }

        res.json({
            success: true,
            data: result[0]
        });

    });

});

module.exports = router;