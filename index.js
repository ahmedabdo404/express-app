const express = require('express');
const constants = require('./consts/appConsts');
const connectDB = require('./config/DB');
const EmployeeRoutes = require('./Routes/Employee');
const app = express();

connectDB()
app.listen(port, () => {
  console.log(`app listening at http://localhost:${constants.port}`);
});
// use reueqst body parser middleware
app.use(express.json());

//#region test apis

app.get('/hello', (req, res) => {
  res.send('Hello World!');
});

app.get('/getSum/:num1/:num2', (req, res) => {
  console.log(req.params);

  let num1 = parseInt(req.params.num1);
  let num2 = parseInt(req.params.num2);
  let sum = num1 + num2;

  res.send(`The sum of params is: ${sum}`);
});

app.get('/getSum2', (req, res) => {
  console.log(req.query);

  let num1 = parseInt(req.query.num1);
  let num2 = parseInt(req.query.num2);
  let sum = num1 + num2;

  res.send(`The sum of query is: ${sum}`);
});

app.post('/add', (req, res) => {
  res.send('Added');
});

app.post('/add2', (req, res) => {
  req.body.skills = constants.Dev_Skills;

  // res.send(req.body);
  res.json({ ...req.body, status: 'success' });
});

app.get('/', (req, res) => {
  // res.sendFile(__dirname + '/views/home.ejs'); //→ for basic HTML

  // note: will auto recognise views folder, otherwise you will need to specify the folder
  res.render('home.ejs', {
    name: 'Ahmed',
    isDeveloper: true,
    skills: constants.Dev_Skills
  });
});
//#endregion

// region Employee APIs
app.use('/employee', EmployeeRoutes);

//#endregion