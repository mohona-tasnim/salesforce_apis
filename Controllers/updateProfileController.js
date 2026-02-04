const bcrypt = require('bcrypt');
const { pool } = require('./dbConncetionController');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const dotenv = require('dotenv');
dotenv.config();

exports.updatePasswordController = async (req, res) => {
    const { xsalesmanid, xpassword, xnew_password } = req.body;

    try {
        // Get user from the database using Prisma
        const user = await prisma.salesman.findUnique({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
            },
        });

        if (!user) {
            return res.status(404).json({ result: "Error", message: 'User not found!' });
        }

        // Check if the provided old password matches the stored password
        const passwordMatch = await bcrypt.compare(xpassword, user.xpassword);

        if (!passwordMatch) {
            return res.status(401).json({ result: "Error", message: 'Invalid old password!' });
        }

        // Hash the new password
        const hashedPassword = await bcrypt.hash(xnew_password, 10);

        // Get the current local time for `zutime`
        const currentDateTime = getLocalTimeForTimeZone();

        // Update the user's password and `zutime` in the database using Prisma
        await prisma.salesman.update({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
            },
            data: {
                zutime: currentDateTime,
                xpassword: hashedPassword,
            },
        });

        res.status(200).json({ result: "Success", message: 'Password updated successfully!' });
    } catch (error) {
        console.error('Error updating password:', error);
        res.status(500).json({ result: "Error", message: 'Internal Server Error!' });
    }
};


exports.updateProfileController = async (req, res) => {
    const { xsalesmanid, xfullname, xmobile, xemail, xaddress } = req.body;

    try {
        // Find the user first
        const user = await prisma.salesman.findUnique({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
            },
        });

        if (!user) {
            return res.status(404).json({ result: "Error", message: 'User not found!' });
        }

        // Get current local time for `zutime`
        const currentDateTime = getLocalTimeForTimeZone();

        // Update profile fields
        await prisma.salesman.update({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
            },
            data: {
                zutime: currentDateTime,
                xfullname,
                xmobile,
                xemail,
                xaddress1: xaddress,
            },
        });

        res.status(200).json({ result: "Success", message: 'Profile updated successfully!' });
    } catch (error) {
        console.error('Error updating profile:', error);
        res.status(500).json({ result: "Error", message: 'Internal Server Error!' });
    }
};
