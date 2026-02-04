// middleware/authMiddleware.js

const { pool } = require('../Controllers/dbConncetionController');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const mysql = require("mysql2/promise");

dotenv.config();

const authMiddleware = async (req, res, next) => {
    const token = req.body['token'] || req.headers['token'];

    if (!token) {
        return res.status(403).json({ result: "Error", message: 'No token provided!' });
    }

    /* try { */
        // Promisify jwt.verify for cleaner async/await syntax
        const decoded = await new Promise((resolve, reject) => {
            jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
                if (err) return reject(err);
                resolve(decoded);
            });
        });

        // console.log('Decoded Token:', decoded);

        // Fetch user from database
        const userQuery = 'SELECT * FROM salesman WHERE xsalesmanid = $1';
        const { rows } = await pool.query(userQuery, [decoded.xsalesmanid]);

        if (rows.length === 0) {
            return res.status(401).json({ result: "Error", message: 'Invalid user!' });
        }

        // If user is valid, set userId in request object
        req.userId = decoded.xsalesmanid;
        next();
    /* } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ result: "Error", message: 'Unauthorized: Token has expired!' });
        }
        console.error('JWT Error:', err);
        res.status(500).json({ result: "Error", message: 'Failed to authenticate token!' });
    } */
};

module.exports = authMiddleware;

/* // middleware/authMiddleware.js

const { dbConfig } = require('../Controllers/dbConncetionController')

const mysqlLogin = require('mysql2/promise');
const pool = mysqlLogin.createPool(dbConfig);

const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const authMiddleware = async (req, res, next) => {
    const token = req.body['token'] || req.headers['token'];
    // console.log("token : ", token);
    
    if (!token) {
        return res.status(403).json({ result: "Error", message: 'No token provided!' });
    }

    try {
        // Promisify jwt.verify for cleaner async/await syntax
        const decoded = await new Promise((resolve, reject) => {
            jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
                if (err) return reject(err);
                resolve(decoded);
            });
        });

        // Fetch user from database
        const [users] = await pool.query('SELECT * FROM users WHERE user_id = ?', [decoded.userId]);

        if (users.length === 0) {
            return res.status(401).json({ result: "Error", message: 'Invalid user!' });
        }

        // If user is valid, set userId in request object
        req.userId = decoded.userId;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ result: "Error", message: 'Unauthorized: Token has expired!' });
        }
        console.error(err);
        res.status(500).json({ result: "Error", message: 'Failed to authenticate token!' });
    }
};

module.exports = authMiddleware; */