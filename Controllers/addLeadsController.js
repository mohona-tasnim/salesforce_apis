const fs = require('fs');
const path = require('path');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Make sure Shop_Images folder exists
const shopImagesDir = path.join(__dirname, '../Shop_Images');
if (!fs.existsSync(shopImagesDir)) {
    fs.mkdirSync(shopImagesDir, { recursive: true });
}

exports.createLeadsController = async (req, res) => {
    const {
        xsalesmanid,
        xsalesmanname,
        xshopname,
        xshopaddress,
        xshoptype,
        xshopimg, // base64 string
        xlatitude,
        xlongitude,
        xshopownername,
        xshopownernumber,
        xshopowneremail,
        xstate,
        xcity,
        xzip,
        xstatus,
    } = req.body;

    try {
        let imageName = null;

        if (xshopimg) {
            try {
                // Validate if it's valid base64
                const buffer = Buffer.from(xshopimg, 'base64');

                // Optional: Check if decoded buffer is a valid image (very basic check)
                if (!buffer || buffer.length === 0) {
                    return res.status(400).json({ result: "Error", message: "Invalid image data provided." });
                }

                imageName = `img_${Date.now()}.png`;
                const savePath = path.join(shopImagesDir, imageName);
                fs.writeFileSync(savePath, buffer);
            } catch (imageError) {
                console.error('Error processing image:', imageError);
                return res.status(400).json({ result: "Error", message: "Invalid base64 image data.", error: imageError.message });
            }
        }

        const currentDateTime = getLocalTimeForTimeZone();

        const newLead = await prisma.leads.create({
            data: {
                ztime: currentDateTime,
                zid: parseInt(process.env.BZID),
                xsalesmanid,
                xsalesmanname,
                xshopname,
                xshopaddress,
                xshoptype,
                xshopimg: imageName, // Only image name saved
                xlatitude,
                xlongitude,
                xshopownername,
                xshopownernumber,
                xshopowneremail,
                xstate,
                xcity,
                xzip,
                xcountry: "Bangladesh",
                xstatus,
            },
        });

        await prisma.performance.upsert({
            where: { xsalesmanid },
            update: { total_lead: { increment: 1 } },
            create: {
                xsalesmanid,
                total_lead: 1,
                zid: parseInt(process.env.BZID),
                target_in_days: 1,
                xstatus: 1
            },
        });

        return res.status(200).json({ result: "Success", message: "Lead created successfully!", data: newLead });

    } catch (error) {
        /* if (lead.xshopimg) {
            const imagePath = path.join(shopImagesDir, lead.xshopimg);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        } */

        console.error('Error creating lead:', error);
        return res.status(500).json({ result: "Error", message: "Server error", error: error.message });
    }
};


exports.getAllLeads = async (req, res) => {
    const { xsalesmanid } = req.body;

    try {
        const validUser = await prisma.leads.findFirst({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
            },
        });

        if (!validUser) {
            return res.status(404).json({ result: "Error", message: "Invalid user ID!" });
        }

        const leadsData = await prisma.leads.findMany({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
            },
            orderBy: {
                xleadid: 'desc', // <-- corrected this line
            },
            select: {
                xleadid: true,
                xshopname: true,
                xshopaddress: true,
                xshoptype: true,
                xshopimg: true,
                xshopownername: true,
                xshopownernumber: true,
                xshopowneremail: true,
                xstate: true,
                xcity: true,
                xzip: true,
                xtitle: true,
                xstatus: true,
            },
        });

        if (!leadsData || leadsData.length === 0) {
            return res.status(404).json({ result: "Error", message: "Leads not found!" });
        }

        res.status(200).json({ result: "Success", data: leadsData });
    } catch (err) {
        console.error('Error fetching leads:', err);
        res.status(500).json({ result: "Error", message: err.message });
    }
};

exports.updateLeadController = async (req, res) => {
    const {
        xleadid, // <-- required to update
        xsalesmanid,
        xsalesmanname,
        xshopname,
        xshopaddress,
        xshoptype,
        xshopimg, // optional: base64
        xlatitude,
        xlongitude,
        xshopownername,
        xshopownernumber,
        xshopowneremail,
        xstate,
        xcity,
        xzip,
    } = req.body;

    try {
        // Check if lead exists
        const existingLead = await prisma.leads.findFirst({
            where: {
                xleadid: xleadid,
                xsalesmanid: xsalesmanid,
                zid: parseInt(process.env.BZID),
            },
        });

        if (!existingLead) {
            return res.status(404).json({ result: "Error", message: "Lead not found or access denied!" });
        }

        let imageName = existingLead.xshopimg;

        // Update image if new base64 string provided
        if (xshopimg) {
            try {
                const buffer = Buffer.from(xshopimg, 'base64');
                if (!buffer || buffer.length === 0) {
                    return res.status(400).json({ result: "Error", message: "Invalid image data provided." });
                }

                imageName = `img_${Date.now()}.png`;
                const savePath = path.join(shopImagesDir, imageName);
                fs.writeFileSync(savePath, buffer);
            } catch (imageError) {
                console.error('Error processing image:', imageError);
                return res.status(400).json({ result: "Error", message: "Invalid base64 image data.", error: imageError.message });
            }
        }

        const updatedLead = await prisma.leads.update({
            where: { xleadid: xleadid },
            data: {
                zutime: getLocalTimeForTimeZone(),
                xsalesmanid,
                xsalesmanname,
                xshopname,
                xshopaddress,
                xshoptype,
                xshopimg: imageName,
                xlatitude,
                xlongitude,
                xshopownername,
                xshopownernumber,
                xshopowneremail,
                xstate,
                xcity,
                xzip,
            },
        });

        return res.status(200).json({ result: "Success", message: "Lead updated successfully!", data: updatedLead });

    } catch (error) {
        console.error('Error updating lead:', error);
        return res.status(500).json({ result: "Error", message: "Server error", error: error.message });
    }
};

exports.updateLeadActivityTrackController = async (req, res) => {
    const {
        xleadid, // <-- required to update
        xsalesmanid,
        xshopname,
        xshopaddress,
        xshoptype,
        xlatitude,
        xlongitude,
        xempname,
        xempnumber,
        xempemail,
        xurl,
        xstate,
        xcity,
        xzip,
        xregion,
        xdesc,
    } = req.body;

    try {
        // Check if lead exists
        const existingLead = await prisma.leads.findFirst({
            where: {
                xleadid: xleadid,
                xsalesmanid: xsalesmanid,
                zid: parseInt(process.env.BZID),
            },
        });

        if (!existingLead) {
            return res.status(404).json({ result: "Error", message: "Lead not found or access denied!" });
        }

        const updatedLead = await prisma.leads.update({
            where: { xleadid: xleadid },
            data: {
                zutime: getLocalTimeForTimeZone(),
                xsalesmanid,
                xshopname,
                xshopaddress,
                xshoptype,
                xlatitude,
                xlongitude,
                xempname,
                xempnumber,
                xempemail,
                xurl,
                xstate,
                xcity,
                xzip,
                xregion,
                xdesc,
            },
        });

        return res.status(200).json({ result: "Success", message: "Lead activity updated successfully!", data: updatedLead });

    } catch (error) {
        console.error('Error updating lead:', error);
        return res.status(500).json({ result: "Error", message: "Server error", error: error.message });
    }
};

exports.updateLeadStatusController = async (req, res) => {
    const {
        xleadid,
        xsalesmanid,
        xstatus,
    } = req.body;

    try {
        // Check if lead exists
        const existingLead = await prisma.leads.findFirst({
            where: {
                xleadid: xleadid,
                xsalesmanid: xsalesmanid,
                zid: parseInt(process.env.BZID),
            },
        });

        if (!existingLead) {
            return res.status(404).json({ result: "Error", message: "Lead not found or access denied!" });
        }

        let xtitle = "";
        if (xstatus === 1) {
            xtitle = "own";
        } else if (xstatus === 2) {
            xtitle = "communicating";
        } else if (xstatus === 0) {
            xtitle = "lost";
        }

        const updatedLead = await prisma.leads.update({
            where: { xleadid: xleadid },
            data: {
                zutime: getLocalTimeForTimeZone(),
                xtitle: xtitle,
                xstatus,
            },
        });

        return res.status(200).json({ result: "Success", message: "Status successfully updated!", data: updatedLead });

    } catch (error) {
        console.error('Error updating lead:', error);
        return res.status(500).json({ result: "Error", message: "Server error", error: error.message });
    }
};


exports.deleteLead = async (req, res) => {
    const { xsalesmanid, xleadid } = req.body;

    try {
        // Validate lead exists and belongs to the given salesman
        const lead = await prisma.leads.findFirst({
            where: {
                zid: parseInt(process.env.BZID),
                xsalesmanid: xsalesmanid,
                xleadid: xleadid,
            },
        });

        if (!lead) {
            return res.status(404).json({ result: "Error", message: "Lead not found or access denied!" });
        }

        // Delete associated image if it exists
        if (lead.xshopimg) {
            const imagePath = path.join(shopImagesDir, lead.xshopimg);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        // Proceed to delete
        await prisma.leads.delete({
            where: {
                xleadid: xleadid,
            },
        });

        res.status(200).json({ result: "Success", message: "Lead deleted successfully!" });
    } catch (err) {
        console.error('Error deleting lead:', err);
        res.status(500).json({ result: "Error", message: err.message });
    }
};


// Get a single image
exports.getImage = (req, res) => {
    const imagePath = path.join(process.env.Shop_Image_Upload_Dir, req.params.filename);

    if (!fs.existsSync(imagePath)) {
        return res.status(404).json({ result: "Error", message: 'Image not found' });
    }

    res.sendFile(imagePath, { root: '.' }, (err) => {
        if (err) {
            console.error('Error sending file:', err);
            res.status(500).json({ result: "Error", message: 'Internal Server Error' });
        }
    });
};