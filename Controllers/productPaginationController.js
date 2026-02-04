const { getLocalTimeForTimeZone } = require('./dateTimeController');
const dotenv = require('dotenv');

dotenv.config();

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
// getProductsWithPagination

exports.getProductsWithPagination = async (req, res) => {
    try {
        const categoryId = req.query.categoryId; // The ID of the category
        const page = parseInt(req.query.page) || 1; // Default to page 1
        const limit = parseInt(req.query.limit) || 2; // Default limit for products per subcategory

        const skip = (page - 1) * limit; // Calculate skip for pagination

        // Query to get all categories (assuming a single category per request)
        const categoryData = await prisma.caitem.findMany({
            where: {
                xcat: categoryId, // Filter by category ID
            },
            select: {
                xcat: true, // Category ID
                xcatful: true, // Full name of the category
                xtypeitem: true, // Subcategory ID
                xtaxcat: true, // Tax category
            },
            distinct: ['xtypeitem'], // Ensure distinct subcategories
        });

        // Initialize response structure
        const response = {
            result: "Success",
            total_products: 0,
            current_page: page, // Current page
            products_per_page: limit, // Limit per page
            products: []
        };

        // Create a map to group subcategories under each category
        const categoryMap = {};

        for (const data of categoryData) {
            const { xcat, xcatful, xtypeitem, xtaxcat } = data;

            // Initialize category entry if it doesn't exist
            if (!categoryMap[xcat]) {
                categoryMap[xcat] = {
                    xcat: xcat,
                    xcatful: xcatful,
                    subcategories: []
                };
            }

            // Fetch products for the specific subcategory with pagination
            const products = await prisma.caitem.findMany({
                where: {
                    xtypeitem: xtypeitem, // Filter by subcategory ID
                    xcat: categoryId // Ensure the products belong to the correct category
                },
                skip: skip, // Skip for pagination
                take: limit, // Limit the number of products
                select: {
                    ztime: true,
                    xitem: true,
                    xdesc: true,
                    xlong: true,
                    xstdcost: true,
                    xstdprice: true,
                    xlinks: true,
                },
            });

            // Create a subcategory entry
            const subcategoryEntry = {
                xtypeitem: xtypeitem,
                xtaxcat: xtaxcat,
                products: products
            };

            // Add subcategory entry to the category map
            categoryMap[xcat].subcategories.push(subcategoryEntry);

            // Increment the total product count
            response.total_products += products.length;
        }

        // Convert categoryMap to an array and add to response
        response.products = Object.values(categoryMap);

        // If no products found for the category
        if (response.total_products === 0) {
            return res.status(404).json({
                result: "Error",
                message: "No products found for this category!",
                products: []
            });
        }

        // Return the structured response
        res.status(200).json(response);
    } catch (err) {
        console.error('Error fetching products for category and subcategories:', err);
        res.status(500).json({
            result: "Error",
            error: err.message
        });
    }
};


// Retrieve all products with pagination
exports.getLimitedProducts = async (req, res) => {
    try {
        // Get page and limit from query parameters (default values: page 1, 10 products per page)
        const page = parseInt(req.query.page) || 1; // Default to page 1 if not provided
        const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page if not provided
        const skip = (page - 1) * limit; // Calculate the number of items to skip for pagination

        // Query to get products with pagination
        const products = await prisma.caitem.findMany({
            skip: skip, // Skip the products for previous pages
            take: limit, // Limit the number of products per request
            select: {
                ztime: true,
                xitem: true,
                xdesc: true,
                xlong: true,
                xlinks: true,
                xgitem: true,
                xcat: true,
                xtypeitem: true,
                xcatful: true,
                xtaxcat: true,
                xstdcost: true,
                xstdprice: true,
            },
        });

        // Query to count total products (for pagination info)
        const totalProducts = await prisma.caitem.count();

        // console.log('Products:', products.length);

        // If no products found
        if (products.length === 0) {
            return res.status(404).json({
                result: "Success",
                message: "No more products found!",
                products: [],
            });
        }

        // Calculate total pages
        const totalPages = Math.ceil(totalProducts / limit);

        // Return paginated results
        res.status(200).json({
            result: "Success",
            total_products: totalProducts,
            total_pages: totalPages,
            current_page: page,
            products_per_page: limit,
            products: products,
        });
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ result: "Error", message: err.message });
    }
};
