const express = require('express');
const routers = require('./routes/routes');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use('/', routers)

app.listen(3000, () => console.log("Running"));