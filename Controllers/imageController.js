const path = require('path');
const fs = require('fs');
const multer = require('multer');
const dotenv = require('dotenv');

dotenv.config();

// Function to format the current date and time
function getCurrentDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}_${hour}-${minute}-${second}`;
}

// Set up Multer storage engine
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, process.env.UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        const currentDateTime = getCurrentDateTime();
        const fileExtension = path.extname(file.originalname);
        const newFileName = `${currentDateTime}${fileExtension}`;
        cb(null, newFileName);
    }
});

// File filter to allow only images
const fileFilter = (req, file, cb) => {
    const allowedFileTypes = /jpeg|jpg|png|gif/;
    const mimetype = allowedFileTypes.test(file.mimetype);
    const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'));
    }
};

exports.upload = multer({
    storage: storage,
    fileFilter: fileFilter
});
// module.exports = upload;

// Upload Image
exports.uploadImage = (req, res) => {
    upload.single('image')(req, res, (err) => {
        if (err) {
            return res.status(400).json({ result: "Error", message: err.message });
        }
        const imageUrl = `${req.protocol}://${req.get('host')}/images/${req.file.filename}`;
        res.status(200).json({ result: "Success", message: 'Image uploaded successfully', url: imageUrl });
    });
};

// Get a single image
exports.getSingleProductImage = (req, res) => {
    const imagePath = path.join(process.env.PRODUCT_IMAGE_DIR, req.params.filename);

    console.log("image path:", imagePath);

    if (!fs.existsSync(imagePath)) {
        return res.status(404).json({ result: "Error", message: 'Image not found' });
    }

    res.sendFile(imagePath, { root: '.' }, (err) => {
        if (err) {
            console.error('Error sending file:', err);
            res.status(500).json({ result: "Error", message: 'Internal Server Error' });
        }
    });
};

// Get all images
exports.getAllProductImages = (req, res) => {
    const imagesDir = process.env.PRODUCT_IMAGE_DIR;

    fs.readdir(imagesDir, (err, files) => {
        if (err) {
            return res.status(500).json({ result: "Error", message: 'Unable to scan directory', error: err });
        }

        const imageFiles = files.filter(file => {
            const fileExt = path.extname(file).toLowerCase();
            return ['.jpeg', '.jpg', '.png', '.gif'].includes(fileExt);
        });

        const imageUrls = imageFiles.map(file => `${req.protocol}://${req.get('host')}/images/${file}`);

        res.status(200).json({ result: "Success", images: imageUrls });
    });
};


// Get a single image
exports.getCategoryImage = (req, res) => {
    const imagePath = path.join(process.env.CATEGORY_IMAGE_DIR, req.params.filename);

    if (!fs.existsSync(imagePath)) {
        return res.status(404).json({ result: "Error", message: 'Image not found' });
    }

    res.sendFile(imagePath, { root: '.' }, (err) => {
        if (err) {
            console.error('Error sending file:', err);
            res.status(500).json({ result: "Error", message: 'Internal Server Error' });
        }
    });
};

exports.getAllCategoryImages = (req, res) => {
    const categoryImageDir = process.env.CATEGORY_IMAGE_DIR;

    // Check if the directory exists
    if (!fs.existsSync(categoryImageDir)) {
        return res.status(404).json({ result: "Error", message: 'Image directory not found' });
    }

    // Read the contents of the directory
    fs.readdir(categoryImageDir, (err, files) => {
        if (err) {
            console.error('Error reading directory:', err);
            return res.status(500).json({ result: "Error", message: 'Internal Server Error' });
        }

        // Filter for image files (you can customize the extensions as needed)
        const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif)$/.test(file));

        // Construct image URLs and category names
        const baseImageUrl = `${req.protocol}://${req.get('host')}/images/Category-Images/`;
        const imageUrls = imageFiles.map(file => {
            // Extract category name by removing the extension
            const categoryName = path.parse(file).name;

            return {
                category_name: categoryName,
                file_name: file,
                url: `${baseImageUrl}${file}`,

            };
        });

        // Return the image URLs in the response
        res.status(200).json({
            result: "Success",
            total_images: imageFiles.length,
            images: imageUrls
        });
    });
};
