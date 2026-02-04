const express = require('express');
const http = require('http');
const bodyParser = require('body-parser');

const app = express();
const dotenv = require('dotenv');
const server = http.createServer(app);
app.use(bodyParser.json());

const { pool } = require('./Controllers/dbConncetionController')

dotenv.config();
// const { getLocalTimeForTimeZone } = require('./Controllers/dateTimeController');

const registrationRoute = require('./Routes/registrationRoute');
app.use('/sales', registrationRoute);

const loginRoutes = require('./Routes/loginRoute');
app.use('/sales', loginRoutes);

const updatePasswordRoutes = require('./Routes/updateProfileRoute');
app.use('/sales', updatePasswordRoutes);

const addLeadsRoutes = require('./Routes/addLeadsRoute');
app.use('/sales', addLeadsRoutes);

const performanceRoutes = require('./Routes/performanceRoute');
app.use('/sales', performanceRoutes);

const createCustomerRoute = require('./Routes/createCustomerRoute');
app.use('/sales', createCustomerRoute);

const productRoutes = require('./Routes/productRoute');
app.use('/sales', productRoutes);

const orderRoutes = require('./Routes/ordersRoute');
app.use('/sales', orderRoutes);

const collectionRoutes = require('./Routes/collectionRoute');
app.use('/sales', collectionRoutes);

const imageRoutes = require('./Routes/imageRoute');
app.use('/sales', imageRoutes);

/* const sendEmailRoutes = require('./Routes/sendEmailRoute');
app.use('/sales', sendEmailRoutes); */

const googleLoginRoutes = require('./Routes/googleLoginRoute');
app.use('/sales', googleLoginRoutes);

const adminRoute = require('./Routes/adminRoute');
app.use('/admin', adminRoute);


const adminDashboardRoute = require('./Routes/adminDashboardRoute');
app.use('/admin', adminDashboardRoute);

const webLoginRoute = require('./Routes/webLoginRoute');
app.use('/', webLoginRoute);

const adminWebRoute = require('./Routes/adminWebRoute');
app.use('/admin', adminWebRoute);



server.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});  

pool.query('SELECT NOW() AS now', (err, results) => {
  if (err) {
    console.error('Unable to connect to MySQL:', err);
  } else {
    console.log('Connected to MySQL database:', results[0]);
  }
});
 