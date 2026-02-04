/*const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.dashboardData = async (req, res) => {
    
    console.log('🔥 dashboardData controller hit');

  try {
    // 1️⃣ Total Orders
    const totalOrders = await prisma.orders.count();

    // 2️⃣ Performance (Sales + Leads)
    const performance = await prisma.performance.aggregate({
      _sum: {
        total_sales: true,
        total_lead: true
      }
    });

    // 3️⃣ Collection (Paid + Due)
    const collection = await prisma.collection.aggregate({
      _sum: {
        xpaidamount: true,
        xtotalamount: true
      }
    });

    // 4️⃣ Salesman wise performance
    const salesmanPerformance = await prisma.performance.groupBy({
      by: ['xsalesmanid'],
      _sum: {
        total_sales: true,
        total_lead: true
      }
    });

    res.json({
      totalSales: performance._sum.total_sales || 0,
      totalLeads: performance._sum.total_lead || 0,
      paidAmount: collection._sum.xpaidamount || 0,
      dueAmount:
        (collection._sum.xtotalamount || 0) -
        (collection._sum.xpaidamount || 0),
      totalOrders,
      salesmanPerformance
    });

  } /*catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Dashboard data error' });*/
  /*  catch (error) {
 // console.error('❌ DASHBOARD ERROR:', error);
  res.status(500).json({ message: "Dashboard data error" });
}

  }
//};*/
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.dashboardData = async (req, res) => {
  console.log('🔥 dashboardData controller hit');

  try {
    // 1️⃣ Total Orders
    const totalOrders = await prisma.opord.count();

    // 2️⃣ Performance (Sales + Leads)
    const performance = await prisma.performance.aggregate({
      _sum: {
        total_sales: true,
        total_lead: true
      }
    });

    // 3️⃣ Collections (Paid + Due)
    const collection = await prisma.collections.aggregate({
      _sum: {
        xpaidamount: true,
        xtotalamount: true
      }
    });

    // 4️⃣ Salesman wise performance
    const salesmanPerformance = await prisma.performance.groupBy({
      by: ['xsalesmanid'],
      _sum: {
        total_sales: true,
        total_lead: true
      }
    });

    res.json({
      totalSales: performance._sum.total_sales || 0,
      totalLeads: performance._sum.total_lead || 0,
      paidAmount: collection._sum.xpaidamount || 0,
      dueAmount:
        (collection._sum.xtotalamount || 0) -
        (collection._sum.xpaidamount || 0),
      totalOrders,
      salesmanPerformance
    });

  } catch (error) {
    console.error('❌ DASHBOARD ERROR:', error);
    res.status(500).json({ message: 'Dashboard data error' });
  }
};
