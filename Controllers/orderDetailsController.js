const { pool } = require('./dbConncetionController');
const dotenv = require('dotenv');

dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all product details for a specific order
exports.getAllOrdersBySalesman = async (req, res) => {
    const { xempnum, xcus } = req.body;

    if (!xempnum || !xcus) {
        return res.status(400).json({ result: "Error", message: "Missing required fields!" });
    }

    try {
        // Query to get all orders from the `opord` table for a specific customer within a date range
        const orders = await prisma.opord.findMany({
            where: {
                xempnum: xempnum,
                xcus: xcus,
            },
            select: {
                ztime: true,
                xordernum: true,
                xappamt: true,
                xamtdep: true,
                xnote: true,
                xdate: true,
                xflagord: true,
                xempnum: true,
            }
        });

        if (orders.length === 0) {
            return res.status(404).json({ result: "Error", message: "No orders found for this customer or salesman!" });
        }

        // Iterate through each order to fetch details from `opodt`
        const ordersWithDetails = await Promise.all(
            orders.map(async (order) => {
                const products = await prisma.opodt.findMany({
                    where: {
                        xordernum: order.xordernum,
                    },
                    select: {
                        xitem: true,
                        xdesc: true,
                        xcatful: true,
                        xlong: true,
                        xlinks: true,
                        xrate: true,
                        xqtyset: true,
                        xroword: true,
                    }
                });

                return {
                    ztime: order.ztime,
                    xordernum: order.xordernum,
                    xappamt: order.xappamt,
                    xamtdep: order.xamtdep,
                    xnote: order.xnote,
                    xdate: order.xdate.toISOString().split('T')[0],
                    xflagord: order.xflagord,
                    xempnum: order.xempnum,
                    products: products
                };
            })
        );

        res.status(200).json({ result: "Success", orders: ordersWithDetails });

    } catch (err) {
        res.status(500).json({ result: "Error", message: err.message });
    }
};