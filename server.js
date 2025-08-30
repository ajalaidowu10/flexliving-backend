const express = require('express');
const PORT = 3000;
const cors = require('cors');
const userController = require('./controllers/userController');
const reviewController = require('./controllers/reviewController');
const app = express();
app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use(cors());

app.get('/users', (req, res) => { userController.index(req, res, db) });
app.get('/users/:id', (req, res) => { userController.show(req, res, db) });
app.post('/signin', (req, res) => { userController.signin(req, res) });
app.post('/users', (req, res) => { userController.store(req, res) });
app.get('/api/reviews/hostaway', (req, res) => { reviewController.handle(req, res) });

app.listen(PORT);
