const express = require('express'),
  app = express(),
  port = process.env.PORT || 3000,
  mongoose = require('mongoose'),
  Task = require('./api/models/todoListModel'), // created model loading here
  bodyParser = require('body-parser');

// mongoose instance connection url connection
mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://tuanlmgcs220278:Minhtuan992004%40@cluster0.b2sa9zh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const routes = require('./api/routes/todoListRoutes'); // importing route
routes(app); // register the route

app.listen(port);

console.log('todo list RESTful API server started on: ' + port);
