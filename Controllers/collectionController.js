const { pool } = require('./dbConncetionController');
const dotenv = require('dotenv');
const { getLocalTimeForTimeZone } = require('./dateTimeController');

dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


exports.getCreditCollections = async (req, res) => {
  const { xempnum, xcus } = req.query;

  if (!xempnum || !xcus) {
    return res.status(400).json({ result: "Error", message: "Missing xempnum or xcus" });
  }

  try {
    const data = await prisma.opord.findMany({
      where: {
        xempnum: xempnum,
        xcus: xcus,
        xstatus: 1,
        zid: parseInt(process.env.BZID),
      },
      select: {
        zid: true,
        xempnum: true,
        xcus: true,
        xcuspo: true,
        xordernum: true,
        xappamt: true,
        opodt: {
          select: {
            zid: true,
            xordernum: true,
            xroword: true,
            xitem: true,
            xdesc: true,
            xrate: true,
            xqtyset: true,
          }
        }
      },
      orderBy: {
        xordernum: 'desc'
      },
    });

    res.status(200).json({ result: "Success", data });

  } catch (err) {
    console.error("Error fetching credit collection:", err);
    res.status(500).json({ result: "Error", error: err.message });
  }
};


exports.genareteCreditCollection = async (req, res) => {
  const {
    xsalesmanid,
    xsalesmanname,
    xsalesmanphone,
    xcusid,
    xcusname,
    xcusphone,
    xordernum,
    xorderdate,
    xorderitems,
    xtotalamount,
    xpaidamount,
    xdescription
  } = req.body;

  const zid = parseInt(process.env.BZID);

  const currentDateTime = getLocalTimeForTimeZone();

  try {
    // 1. Insert the credit collection
    const collectionEntry = await prisma.collections.create({
      data: {
        ztime: currentDateTime,
        zid,
        xsalesmanid,
        xsalesmanname,
        xsalesmanphone,
        xcusid,
        xcusname,
        xcusphone,
        xordernum,
        xorderdate: new Date(xorderdate),
        xorderitems,
        xtotalamount: parseFloat(xtotalamount),
        xpaidamount: parseFloat(xpaidamount),
        xdescription,
        xstatus: 1
      },
    });

    // 2. Fetch opord record with full match
    const existingOrder = await prisma.opord.findFirst({
      where: {
        zid,
        xordernum,
        xempnum: xsalesmanid,
        xcus: xcusid,
      },
      select: {
        xamtdep: true,
      },
    });

    if (!existingOrder) {
      return res.status(404).json({ result: "Error", error: "Matching order not found in opord" });
    }

    const newAmtDep = parseFloat(existingOrder.xamtdep || 0) + parseFloat(xpaidamount);

    // 3. Update the xamtdep in opord
    await prisma.opord.updateMany({
      where: {
        zid,
        xordernum,
        xempnum: xsalesmanid,
        xcus: xcusid,
      },
      data: {
        xamtdep: newAmtDep,
      },
    });

    // 3. Calculate total xamtdep for the salesman
    const totalAmtDepForSalesman = await prisma.opord.aggregate({
      _sum: {
        xappamt: true,
        xamtdep: true,
      },
      where: {
        zid,
        xempnum: xsalesmanid,
      },
    });

    await prisma.performance.upsert({
      where: { xsalesmanid },
      update: {
        xtotalamount: parseFloat(totalAmtDepForSalesman._sum.xappamt || 0),
        xpaidamount: parseFloat(totalAmtDepForSalesman._sum.xamtdep || 0)
      },
      create: {
        xsalesmanid,
        xtotalamount: parseFloat(totalAmtDepForSalesman._sum.xappamt || 0),
        xpaidamount: parseFloat(totalAmtDepForSalesman._sum.xamtdep || 0),
        zid,
        target_in_days: 1,
        xstatus: 1,
      },
    });

    res.status(200).json({ result: "Success", data: collectionEntry });
  } catch (err) {
    console.error("Error in credit collection:", err);
    res.status(500).json({ result: "Error", error: err.message });
  }
};

