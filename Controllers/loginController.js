const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool } = require('./dbConncetionController');
const dotenv = require('dotenv');

dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.loginController = async (req, res) => {
    const { xemail, xpassword } = req.body;

    console.log("Try login with:", xemail, xpassword);

    try {
        // Get user from the database using Prisma
        const user = await prisma.salesman.findFirst({
            where: {
                xemail: xemail,
            },
        });

        // Check if the user exists
        if (!user) {
            return res.status(401).json({ result: "Error", message: 'Invalid email address!' });
        }

        // Check if the password is correct
        const passwordMatch = await bcrypt.compare(xpassword, user.xpassword);

        if (!passwordMatch) {
            return res.status(401).json({ result: "Error", message: 'Invalid password!' });
        }

        // Generate JWT token
        const token = jwt.sign({ xsalesmanid: user.xsalesmanid }, process.env.JWT_SECRET, { expiresIn: '12h' });

        const performance = await prisma.performance.findFirst({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: user.xsalesmanid,
            },
            orderBy: {
                id: 'desc', // latest record if there are multiple
            },
            select: {
                lead_target: true,
                total_lead: true,
                sales_target: true,
                total_sales: true,
                own_target: true,
                total_own: true,
                xtotalamount: true,
                xpaidamount: true
            }
        });

        // Return user details along with the token
        res.status(200).json({
            result: "Success",
            xsalesmanid: user.xsalesmanid,
            xfullname: user.xfullname,
            xemail: user.xemail,
            xmobile: user.xmobile,
            xaddress: user.xaddress1,
            token,
            performance: performance || null
        });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ result: "Error", message: 'Internal Server Error' });
    }
};