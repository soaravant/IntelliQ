const express = require('express');
const mysql = require("mysql");
const cors = require("cors");
const intelliqRoutes = require('./routes/intelliqRoutes');


// express app
const app = express();

//
app.use(cors());
app.use(express.json());

// listen for requests
app.listen(9103);

// IntelliQ routes
app.use('/intelliq_api', intelliqRoutes);

// 404 page
app.use((req, res) => {
  res.status(404).render('404', { title: '404' });
});