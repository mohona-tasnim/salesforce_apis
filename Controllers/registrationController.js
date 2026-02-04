const { pool } = require('./dbConncetionController');
const { incrementalSalesManId } = require('./autoIncrementFunction');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.registrationController = async (req, res) => {
  const { xfullname, xmobile, xemail, xaddress1, xnid, xstate, xcity, xpassword } = req.body;

  try {
    console.log("Trying to registar!!!")
    // Check if a user with the provided email already exists
    const existingUser = await prisma.salesman.findFirst({
      where: {
        xemail: xemail, // Check for the provided email address
      },
    });

    if (existingUser) {
      return res.status(400).json({ result: "Error", message: 'Email is already registered!' });
    }

    // Get the latest user ID and increment it
    const lastUser = await prisma.salesman.findFirst({
      orderBy: {
        xsalesmanid: 'desc',
      },
    });

    let newUserId;
    if (!lastUser) {
      // No users yet, start with the first ID
      newUserId = 'SM-000001';
    } else {
      const lastUserId = lastUser.xsalesmanid;
      newUserId = incrementalSalesManId(lastUserId);
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(xpassword, 10);

    // Get the current timestamp
    const currentDateTime = getLocalTimeForTimeZone();

    // Save the user in the database with the new user ID
    const newUser = await prisma.salesman.create({
      data: {
        ztime: currentDateTime,
        zid: parseInt(process.env.BZID),
        xsalesmanid: newUserId,
        xfullname: xfullname,
        xmobile: xmobile,
        xemail: xemail,
        xaddress1: xaddress1,
        xnid: xnid,
        xstate: xstate,
        xcity: xcity,
        xpassword: hashedPassword,
        xcountry: "Bangladesh",
        xstatus: 1,
        zid: 7,
      },
    });

    res.status(200).json({ result: "Success", message: 'User registered successfully!', xcus: newUserId });
  } catch (err) {
    console.error('Error during registration:', err);
    res.status(500).json({ result: "Error", message: 'Internal server error!' });
  }
};

exports.updateCustomerInformation = async (req, res) => {
  const { xcus, xphone, xtcus, xgcus, xstatuscus, xaccar, xtaxscope, xcountry } = req.body;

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
      xtcus: xtcus || existingInformation.xtcus,
      xgcus: xgcus || existingInformation.xgcus,
      xstatuscus: xstatuscus || existingInformation.xstatuscus,
      xaccar: xaccar || existingInformation.xaccar,
      xtaxscope: xtaxscope || existingInformation.xtaxscope,
      xcountry: xcountry || existingInformation.xcountry,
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

    res.status(200).json({ result: "Success", xcus: xcus, message: 'Address updated successfully!' });
  } catch (err) {
    res.status(500).json({ result: "Error", message: err.message });
  }
};

