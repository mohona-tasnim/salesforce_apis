const mysql = require('mysql2/promise');

const { dbConfig } = require('./dbConncetionController')

exports.itemPaginationController = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10; // Default page size is 10

  try {
    const connection = await mysql.createConnection(dbConfig);

    // Get total number of products
    const [totalRows] = await connection.execute('SELECT COUNT(*) as total FROM products');
    const totalItems = totalRows[0].total;

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    // Get paginated products
    const [rows] = await connection.execute('SELECT * FROM products LIMIT ?, ?', [startIndex, pageSize]);
    const paginatedMessages = rows;

    res.status(200).json({
      result: "Success",
      totalItems,
      page,
      pageSize,
      totalPages: Math.ceil(totalItems / pageSize),
      messages: paginatedMessages,
    });

    await connection.end();
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ result: "Error", message: 'Internal Server Error' });
  }
};

const page = parseInt(req.query.page) || 1;  // Default to page 1
const limit = parseInt(req.query.limit) || 10;  // Default to 10 items per page
const skip = (page - 1) * limit;

const products = await prisma.caitem.findMany({
    skip,
    take: limit,
    select: {
        // your select fields here
    },
});

const totalProducts = await prisma.caitem.count();
