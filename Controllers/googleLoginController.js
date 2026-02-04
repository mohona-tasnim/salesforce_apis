const { pool } = require('./dbConncetionController');
const { incrementalSalesManId } = require('./autoIncrementFunction');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.googleLoginController = async (req, res) => {
  const { google_id, xfullname, xemail, xphoto } = req.body;

  console.log(
    "Try login with: ", google_id, xfullname, email, xphoto);

  try {
    // 1. Check if user already exists
    const existingUser = await prisma.salesman.findFirst({
      where: { xemail: xemail },
    });

    if (existingUser) {
      return res.status(200).json({
        result: "Error",
        message: "User already exists.",
        xcus: existingUser.xsalesmanid,
      });
    }

    // 2. Get last salesman ID and generate new one
    const lastUser = await prisma.salesman.findFirst({
      orderBy: {
        xsalesmanid: 'desc',
      },
    });

    let newUserId;
    if (!lastUser) {
      newUserId = 'SM-000001';
    } else {
      const lastUserId = lastUser.xsalesmanid;
      newUserId = incrementalSalesManId(lastUserId);
    }

    // 3. Get current time
    const currentDateTime = getLocalTimeForTimeZone();

    // 4. Save user in DB
    const newUser = await prisma.salesman.create({
      data: {
        ztime: currentDateTime,
        zid: parseInt(process.env.BZID),
        xsalesmanid: newUserId,
        xfullname: xfullname,
        xemail: xemail,
        xpassword: '123456',
        xaddress2: xphoto || null,
        xcountry: "Bangladesh",
        xstatus: 1,
        xtitle: google_id,
      },
    });

    res.status(200).json({
      result: "Success",
      message: "User registered with Google successfully!",
      xcus: newUserId,
    });

  } catch (err) {
    console.error('Google login error:', err);
    res.status(500).json({ result: "Error", message: "Internal server error!" });
  }
};
