const { pool } = require('./dbConncetionController');
const { incrementUserId } = require('./autoIncrementFunction');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createCustomerController = async (req, res) => {
  const { xleadid, xorg, xshort, xemail, xmobile, xpassword, xsalesmanid, xsalesmanname, xshopname, xshopaddress, xshoptype, xshopimg, xstatus } = req.body;

  try {

    // Check if a user with the provided email already exists
    const existingUser = await prisma.cacus.findFirst({
      where: {
        xemail: xemail, // Check for the provided email address
      },
    });

    if (existingUser) {
      return res.status(400).json({ result: "Error", message: 'Customer email is already registered!' });
    }

    // Get the latest user ID and increment it
    const lastUser = await prisma.cacus.findFirst({
      orderBy: {
        xcus: 'desc',
      },
    });

    let newUserId;
    if (!lastUser) {
      // No users yet, start with the first ID
      newUserId = 'CUS-000001';
    } else {
      const lastUserId = lastUser.xcus;
      newUserId = incrementUserId(lastUserId);
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(xpassword, 10);

    // Get the current timestamp
    const currentDateTime = getLocalTimeForTimeZone();

    await prisma.leads.update({
      where: { xleadid: xleadid, xsalesmanid: xsalesmanid },
      data: {
        zutime: getLocalTimeForTimeZone(),
        xtitle: 'created',
        // xstatus: 1
      },
    });

    // Save the user in the database with the new user ID
    const newUser = await prisma.cacus.create({
      data: {
        ztime: currentDateTime,
        zid: parseInt(process.env.BZID),
        xcus: newUserId,
        xorg: xorg,
        xshort: xshort,
        xemail: xemail,
        xmobile: xmobile,
        xpassword: hashedPassword,
        xsalesmanid: xsalesmanid,
        xsalesmanname: xsalesmanname,
        xshopname: xshopname,
        xshopaddress: xshopaddress,
        xshoptype: xshoptype,
        xshopimg: xshopimg,
        xphone: xmobile,
        xindustry: "Individual",
        xstatuscus: "Open Normal",
        xtaxscope: "Local-Registered",
        xcountry: "Bangladesh",
        xstatus: xstatus
      },
    });

    res.status(200).json({ result: "Success", message: 'User registered successfully!', xcus: newUserId });
  } catch (err) {
    console.error('Error during registration:', err);
    res.status(500).json({ result: "Error", message: 'Internal server error!' });
  }
};

exports.getAllCustomersController = async (req, res) => {

  console.log("trying to get all custmer");

  try {
    const customers = await prisma.cacus.findMany({
      orderBy: {
        xcus: 'asc', // or 'desc' if you want latest first
      },
      where: {
        zid: parseInt(process.env.BZID),
      },
      select: {
        ztime: true,
        zutime: true,
        xcus: true,
        xorg: true,
        xshort: true,
        xemail: true,
        xphone: true,
        xmobile: true,
        xadd1: true,
        xadd2: true,
        xsalesmanid: true,
        xsalesmanname: true,
        xshopname: true,
        xshopaddress: true,
        xstatus: true,
      },
    });

    res.status(200).json({
      result: "Success",
      message: "Customers fetched successfully!",
      data: customers,
    });
  } catch (err) {
    console.error('Error fetching customers:', err);
    res.status(500).json({
      result: "Error",
      message: "Internal server error!",
    });
  }
};

exports.getAllCustomersControllerBySalesmanId = async (req, res) => {
  const { xsalesmanid } = req.body;

  try {
    const customers = await prisma.cacus.findMany({
      orderBy: {
        xcus: 'asc', // or 'desc' if you want latest first
      },
      where: {
        zid: parseInt(process.env.BZID),
        xsalesmanid: xsalesmanid
      },
      select: {
        ztime: true,
        zutime: true,
        xcus: true,
        xorg: true,
        xshort: true,
        xemail: true,
        xphone: true,
        xmobile: true,
        xadd1: true,
        xadd2: true,
        xsalesmanid: true,
        xsalesmanname: true,
        xshopname: true,
        xshopaddress: true,
        xshoptype: true,
        xshopimg: true,
        xstatus: true,
      },
    });

    console.log("Response:", res);

    res.status(200).json({
      result: "Success",
      message: "Customers fetched successfully!",
      data: customers,
    });
  } catch (err) {
    console.error('Error fetching customers:', err);
    res.status(500).json({
      result: "Error",
      message: "Internal server error!",
    });
  }
};


exports.updateCustomerInformation = async (req, res) => {
  const { xcus, xphone, xsalesmanid, xsalesmanname, xshopname, xshopaddress, xshoptype, xshopimg, xlatitude, xlongitude } = req.body;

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
    const existingInformation = await prisma.cacus.findUnique({
      where: {
        zid_xcus: {
          zid: parseInt(process.env.BZID),
          xcus: xcus,
        },
      },
    });

    const currentDateTime = getLocalTimeForTimeZone();

    // Use the existing values if the provided values are empty or null
    const updateCustomerData = {
      zutime: currentDateTime,
      xphone: xphone || existingInformation.xphone,
      xsalesmanid: xsalesmanid || existingInformation.xsalesmanid,
      xsalesmanname: xsalesmanname || existingInformation.xsalesmanname,
      xshopname: xshopname || existingInformation.xshopname,
      xshopaddress: xshopaddress || existingInformation.xshopaddress,
      xshoptype: xshoptype || existingInformation.xshoptype,
      xshopimg: xshopimg || existingInformation.xshopimg,
      xlatitude: xlatitude || existingInformation.xlatitude,
      xlongitude: xlongitude || existingInformation.xlongitude
    };

    // Update the address with either the new values or the existing ones if no new values are provided
    await prisma.cacus.update({
      where: {
        zid_xcus: {
          zid: parseInt(process.env.BZID),
          xcus: xcus,
        },
      },
      data: updateCustomerData,
    });

    res.status(200).json({ result: "Success", xcus: xcus, message: 'User updated successfully!' });
  } catch (err) {
    res.status(500).json({ result: "Error", message: err.message });
  }
};

exports.deleteCustomerById = async (req, res) => {
  const { xcus, xsalesmanid } = req.body;
  
  if (!xcus || !xsalesmanid) {
    return res.status(400).json({
      result: "Error",
      message: "Missing required fields!",
    });
  }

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

    const result = await prisma.cacus.deleteMany({
      where: {
        zid: parseInt(process.env.BZID),
        xcus: xcus,
        xsalesmanid: xsalesmanid,
      },
    });

    if (result.count === 0) {
      return res.status(404).json({ result: "Error", message: 'User not found!' });
    }

    res.status(200).json({ result: "Success", message: 'User deleted successfully!' });
  } catch (err) {
    res.status(500).json({ result: "Error", message: err.message });
  }
};
