// ordersMstController.js
const { incrementOrderNumber } = require('./autoIncrementFunction');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const { pool } = require('./dbConncetionController');
const dotenv = require('dotenv');

dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all orders
exports.getOrders = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM orders_mst');
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getOrdersByCustomer = async (req, res) => {
    const { xempnum, xcus, startDate, endDate } = req.body;

    try {
        // Query to get all orders from the `opord` table for a specific customer within a date range
        const orders = await prisma.opord.findMany({
            where: {
                xempnum: xempnum,
                xcus: xcus,
                xdate: {
                    gte: new Date(startDate), // Greater than or equal to the start date
                    lte: new Date(endDate),   // Less than or equal to the end date
                }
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
            return res.status(404).json({ result: "Error", message: "No orders found for this customer within the date range." });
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


exports.createOrder = async (req, res) => {
    const { xcus, xappamt, xcuspo, xflagord, xempnum, xamtdep, xnote, products } = req.body;

    try {
        // Get the latest order number from the database
        const latestOrder = await prisma.opord.findFirst({
            orderBy: {
                xordernum: 'desc',
            },
            select: {
                xordernum: true,
            },
        });

        const currentDateTime = getLocalTimeForTimeZone();
        const latestOrderNumber = latestOrder ? latestOrder.xordernum : 'CO-0000001';
        const newOrderNumber = incrementOrderNumber(latestOrderNumber);

        // Use Prisma transaction to handle both inserts atomically
        await prisma.$transaction(async (prisma) => {
            // Insert the new order into the `opord` table
            await prisma.opord.create({
                data: {
                    ztime: currentDateTime,
                    zid: parseInt(process.env.BZID),
                    xordernum: newOrderNumber,
                    xcus: xcus,
                    xflagord: xflagord,
                    xappamt: xappamt,
                    xdate: currentDateTime,
                    xcuspo: xcuspo,
                    xempnum: xempnum,
                    xamtdep: xamtdep,
                    xnote: xnote,
                    xstatus: 1,
                },
            });

            // Insert each product into the `opodt` table
            const orderItems = products.map(product => ({
                ztime: currentDateTime,
                zid: parseInt(process.env.BZID),
                xordernum: newOrderNumber,
                xitem: product.xitem,
                xdesc: product.xdesc,
                xlong: product.xlong,
                xlinks: product.xlinks,
                xcatful: product.xcatful,
                xrate: parseFloat(product.xrate),
                xqtyset: parseFloat(product.xqtyset),
                xroword: parseInt(product.xroword),
                xstatus: 1
            }));

            await prisma.opodt.createMany({
                data: orderItems,
            });
        });

        res.status(200).json({ result: "Success", order_number: newOrderNumber, total_price: xappamt });

    } catch (err) {
        console.error('Error creating order:', err);
        res.status(500).json({ result: "Error", error: err.message });
    }
};


// Update an order
exports.updateOrder = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await pool.query(
            'UPDATE orders_mst SET status = ? WHERE id = ?',
            [status, id]
        );
        res.status(200).json({ message: 'Order updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete an order
exports.deleteOrder = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM orders_mst WHERE id = ?', [id]);
        res.status(200).json({ message: 'Order deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
