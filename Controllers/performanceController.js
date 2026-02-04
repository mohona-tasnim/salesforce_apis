const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { getLocalTimeForTimeZone } = require('./dateTimeController');

exports.createPerformanceController = async (req, res) => {
    const {
        xsalesmanid,
        target_in_days,
        lead_target = 0,
        sales_target = 0,
        own_target = 0,
        xstatus = 0
    } = req.body;

    try {
        const zid = parseInt(process.env.BZID);

        // 1. Check if performance already exists for this salesman
        const existing = await prisma.performance.findUnique({
            where: { xsalesmanid }
        });

        if (existing) {
            return res.status(400).json({ result: "Error", message: "Performance already exists for this salesman." });
        }

        // 2. Count total leads from leads table
        const total_lead = await prisma.leads.count({
            where: {
                zid,
                xsalesmanid
            }
        });

        // 3. Set current timestamps
        const timestamp = getLocalTimeForTimeZone();

        // 4. Create performance record
        const newPerformance = await prisma.performance.create({
            data: {
                ztime: timestamp,
                zid,
                xsalesmanid,
                target_in_days,
                lead_target: parseInt(lead_target),
                total_lead,
                sales_target: parseFloat(sales_target),
                total_sales: 0.00, // You can later update this
                own_target: parseFloat(own_target),
                total_own: 0.00, // You can later update this
                xstatus: parseInt(xstatus),
            }
        });

        return res.status(201).json({ result: "Success", message: "Performance created successfully", data: newPerformance });

    } catch (error) {
        console.error("Error creating performance:", error);
        res.status(500).json({ result: "Error", message: "Internal server error", error: error.message });
    }
};

exports.updatePerformanceController = async (req, res) => {
    const {
        xsalesmanid,
        lead_target,
        sales_target,
        own_target,
        xstatus
    } = req.body;

    try {
        const zid = parseInt(process.env.BZID);

        // 1. Check if performance exists
        const existing = await prisma.performance.findUnique({
            where: { xsalesmanid }
        });

        if (!existing) {
            return res.status(404).json({ result: "Error", message: "No performance record found for this salesman." });
        }

        // 2. Count total leads again
        const total_lead = await prisma.leads.count({
            where: {
                zid,
                xsalesmanid
            }
        });

        // 3. Get current time
        const timestamp = getLocalTimeForTimeZone();

        // 4. Update performance
        const updatedPerformance = await prisma.performance.update({
            where: { xsalesmanid },
            data: {
                zutime: timestamp,
                lead_target: lead_target !== undefined ? parseInt(lead_target) : existing.lead_target,
                total_lead,
                sales_target: sales_target !== undefined ? parseFloat(sales_target) : existing.sales_target,
                own_target: own_target !== undefined ? parseFloat(own_target) : existing.own_target,
                xstatus: xstatus !== undefined ? parseInt(xstatus) : existing.xstatus
            }
        });

        return res.status(200).json({ result: "Success", message: "Performance updated successfully!", data: updatedPerformance });

    } catch (error) {
        console.error("Error updating performance:", error);
        res.status(500).json({ result: "Error", message: "Internal server error", error: error.message });
    }
};


exports.getPerformanceBySalesmanId = async (req, res) => {
    const { xsalesmanid } = req.params;

    try {
        const performance = await prisma.performance.findUnique({
            where: { xsalesmanid },
            select: {
                zid: true,
                xsalesmanid: true,
                target_in_days: true,
                lead_target: true,
                total_lead: true,
                sales_target: true,
                total_sales: true,
                own_target: true,
                total_own: true,
            }
        });

        if (!performance) {
            return res.status(404).json({ result: "Error", message: "No performance data found for this salesman." });
        }

        const performanceData = [
            {
                label: "Lead",
                target: performance.lead_target.toString(),
                total: performance.total_lead.toString()
            },
            {
                label: "Own",
                target: performance.own_target.toString(),
                total: performance.total_own.toString()
            },
            {
                label: "Sales",
                target: performance.sales_target.toString(),
                total: performance.total_sales.toString()
            }
        ];

        return res.status(200).json({
            result: "Success",
            data: {
                zid: performance.zid,
                xsalesmanid: performance.xsalesmanid,
                target_in_days: performance.target_in_days,
                performance: performanceData
            }
        });

    } catch (error) {
        console.error("Error fetching performance data:", error);
        res.status(500).json({ result: "Error", message: "Internal server error", error: error.message });
    }
};
