const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const dotenv = require('dotenv');
const { getLocalTimeForTimeZone } = require('./dateTimeController');

dotenv.config();

// CREATE Address
exports.createAndUpdateAddress = async (req, res) => {
    const { xcus, xadd1, xadd2, xcity, xstate, xzip, xcountry } = req.body;

    try {
        const validCustomer = await prisma.cacus.findUnique({
            where: {
                zid_xcus: {
                    zid: parseInt(process.env.BZID),
                    xcus: xcus,
                },
            },
        });

        if (!validCustomer) {
            return res.status(404).json({ result: "Error", message: "Invalid customer ID!" });
        }

        // Get the existing address for the customer
        const existingAddress = await prisma.cacus.findUnique({
            where: {
                zid_xcus: {
                    zid: parseInt(process.env.BZID),
                    xcus: xcus,
                },
            },
        });

        const currentDateTime = getLocalTimeForTimeZone();

        // Use the existing values if the provided values are empty or null
        const updatedAddressData = {
            zutime: currentDateTime,
            xadd1: xadd1 || existingAddress.xadd1,
            xadd2: xadd2 || existingAddress.xadd2,
            xcity: xcity || existingAddress.xcity,
            xstate: xstate || existingAddress.xstate,
            xzip: xzip || existingAddress.xzip,
            xcountry: xcountry || existingAddress.xcountry,
        };

        // Update the address with either the new values or the existing ones if no new values are provided
        await prisma.cacus.update({
            where: {
                zid_xcus: {
                    zid: parseInt(process.env.BZID),
                    xcus: xcus,
                },
            },
            data: updatedAddressData,
        });

        res.status(200).json({ result: "Success", xcus: xcus, message: 'Address updated successfully!' });
    } catch (err) {
        res.status(500).json({ result: "Error", message: err.message });
    }
};


exports.getAddress = async (req, res) => {
    const { xcus } = req.body;

    const validCustomer = await prisma.cacus.findUnique({
        where: {
            zid_xcus: {
                zid: parseInt(process.env.BZID),
                xcus: xcus,
            },
        },
    });

    if (!validCustomer) {
        return res.status(404).json({ result: "Error", message: "Invalid customer ID!" });
    }

    try {
        // Retrieve the address record using the composite key
        const address = await prisma.cacus.findUnique({
            where: {
                zid_xcus: {
                    zid: parseInt(process.env.BZID),
                    xcus: xcus,
                },
            },
            select: {
                xcus: true,
                xorg: true,
                xmobile: true,
                xadd1: true,
                xadd2: true,
                xcity: true,
                xstate: true,
                xzip: true,
                xcountry: true,
            },
        });

        if (!address) {
            return res.status(404).json({ result: "Error", message: "Address not found!" });
        }

        res.status(200).json({ result: "Success", address: address });
    } catch (err) {
        res.status(500).json({ result: "Error", message: err.message });
    }
};

// UPDATE Address by ID
exports.updateAddressById = async (req, res) => {
    const { user_id } = req.params;
    const { username, phone, address, zip_code, country, type, status } = req.body;

    // Convert `null` values to empty strings
    const formattedZipCode = zip_code === null ? '' : zip_code;
    const formattedCountry = country === null ? '' : country;

    // Ensure status is either 0 or 1
    const formattedStatus = (status === null || status !== 1) ? 0 : 1;

    try {
        const [result] = await pool.query(
            `UPDATE addresses SET username = ?, phone = ?, address = ?, zip_code = ?, country = ?, type = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?`,
            [username, phone, address, formattedZipCode, formattedCountry, type, formattedStatus, user_id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ result: "Error", message: 'Address not found' });
        }
        res.status(200).json({ result: "Success", message: 'Address updated successfully!' });
    } catch (err) {
        res.status(500).json({ result: "Error", message: err.message });
    }
};

// DELETE Address by ID
exports.deleteAddressById = async (req, res) => {
    const { user_id, address_id } = req.body; // Get both user_id and address_id from params
    try {
        const [result] = await pool.query(
            `DELETE FROM addresses WHERE user_id = ? AND id = ?`,
            [user_id, address_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ result: "Error", message: 'Address not found!' });
        }

        res.status(200).json({ result: "Success", message: 'Address deleted successfully!' });
    } catch (err) {
        res.status(500).json({ result: "Error", message: err.message });
    }
};
