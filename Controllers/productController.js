const { incrementProductNumber } = require('./autoIncrementFunction');
const { getLocalTimeForTimeZone } = require('./dateTimeController');
const { pool } = require('./dbConncetionController');
const dotenv = require('dotenv');

dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Insert product
exports.insertProduct = async (req, res) => {
    const { xdesc, xlong, xlinks, xgitem, xcitem, xcat, xtypeitem, xcatful, xtaxcat, xwh, xstdcost, xstdprice, xunitstk } = req.body;

    try {
        // Get the latest product ID and increment it
        const lastProduct = await prisma.caitem.findFirst({
            orderBy: {
                xitem: 'desc',
            },
        });

        let newProductId;
        if (!lastProduct) {
            // No products yet, start with the first ID
            newProductId = 'ITM-0000001';
        } else {
            const lastProductId = lastProduct.xitem;
            newProductId = incrementProductNumber(lastProductId); // Implement the increment logic
        }

        // Get the current timestamp
        const currentDateTime = getLocalTimeForTimeZone();

        // Insert product using Prisma
        const newProduct = await prisma.caitem.create({
            data: {
                ztime: currentDateTime,
                zid: parseInt(process.env.BZID), // Assuming BZID is in environment variables
                xitem: newProductId,
                xdesc: xdesc,
                xlong: xlong,
                xlinks: xlinks || null, // Handle file links if necessary
                xgitem: xgitem,
                xcitem: xcitem,
                xcat: xcat,
                xtypeitem: xtypeitem,
                xcatful: xcatful,
                xtaxcat: xtaxcat,
                xwh: xwh,
                xstdcost: xstdcost,
                xstdprice: xstdprice,
                xunitstk: xunitstk,
                xyesno: "0",
            },
        });

        res.status(200).json({
            result: "Success",
            xitem: newProduct.xitem,
            xdesc: newProduct.xdesc,
            message: 'Product inserted successfully!',
        });
    } catch (err) {
        res.status(500).json({
            result: "Error",
            message: err.message,
        });
    }
};


exports.getAllProductItems = async (req, res) => {
    try {
        // Query to get all products along with their categories and subcategories
        const products = await prisma.caitem.findMany({
            select: {
                xitem: true,
                xdesc: true,
                xlong: true,
                xlinks: true,
                xgitem: true,
                xcitem: true,
                xcat: true,
                xtypeitem: true,
                xcatful: true,
                xtaxcat: true,
                xstdcost: true,
                xstdprice: true,
                xwh: true,
                xunitstk: true,
                xyesno: true,
            }
        });


        // If no products found
        if (products.length === 0) {
            return res.status(404).json({
                result: "Error",
                message: "No products found!",
                products: products
            });
        }

        // Return the grouped products
        res.status(200).json({
            result: "Success",
            total_products: products.length,
            products: products
        });
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({
            result: "Error",
            error: err.message
        });
    }
};

// Prisma query to get all products
exports.getAllProducts = async (req, res) => {
    try {
        // Query to get all products along with their categories and subcategories
        const products = await prisma.caitem.findMany({
            select: {
                zid: true,
                ztime: true,
                xitem: true,
                xdesc: true,
                xlong: true,
                xlinks: true,
                xgitem: true,
                xcitem: true,
                xcat: true,
                xtypeitem: true,
                xcatful: true,
                xtaxcat: true,
                xstdcost: true,
                xstdprice: true,
                xwh: true,
                xunitstk: true,
                xyesno: true,
            }
        });

        // Group products by category and subcategory
        const groupedProducts = {};

        products.forEach(product => {
            const categoryId = product.xcat;
            const subCategoryId = product.xtypeitem;

            // Check if category already exists
            if (!groupedProducts[categoryId]) {
                groupedProducts[categoryId] = {
                    xcat: categoryId,
                    xcatful: product.xcatful,
                    subcategories: {}
                };
            }

            // Check if subcategory already exists within the category
            if (!groupedProducts[categoryId].subcategories[subCategoryId]) {
                groupedProducts[categoryId].subcategories[subCategoryId] = {
                    xtypeitem: subCategoryId,
                    xtaxcat: product.xtaxcat,
                    products: []
                };
            }

            const currentDateTime = getLocalTimeForTimeZone();

            // Add product to the subcategory's product list
            groupedProducts[categoryId].subcategories[subCategoryId].products.push({
                ztime: product.ztime,
                xitem: product.xitem,
                xdesc: product.xdesc,
                xlong: product.xlong,
                xstdcost: product.xstdcost,
                xstdprice: product.xstdprice,
                xlinks: product.xlinks,
                // created_at: currentDateTime,
            });
        });

        // Transform the grouped products into the desired structure
        const response = Object.values(groupedProducts).map(category => {
            category.subcategories = Object.values(category.subcategories);
            return category;
        });

        // If no products found
        if (response.length === 0) {
            return res.status(404).json({
                result: "Error",
                message: "No products found!",
                products: response
            });
        }

        // Return the grouped products
        res.status(200).json({
            result: "Success",
            total_products: products.length,
            products: response
        });
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({
            result: "Error",
            error: err.message
        });
    }
};
