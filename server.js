require("dotenv").config();
const express = require("express"),
  bodyParser = require("body-parser"),
  db = require("./server/config/db"),
  env = require("./server/config/env"),
  router = require("./server/router/index"),
  morgan = require("morgan"),
  fileUpload = require("express-fileupload"),
  app = express();

const passphrase = process.env.PASSPHRASE_SSL;
const https = require("https");
const fs = require("fs");

app.use(morgan("combined"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(fileUpload());

//detect the be is running
app.get("/", (req, res) => {
  res.send("WS IS RUNNING");
});

app.use((req, res, next) => {
  res.header("Content-Type", "application/json");

  // Website you wish to allow to connect
  // res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5001');
  res.setHeader("Access-Control-Allow-Origin", "*");

  // Request methods you wish to allow
  // res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");

  // Request headers you wish to allow
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With, Content-Type, Authorization"
  );

  //res.header('Access-Control-Allow-Headers', 'X-Requested-With, content-type, x-token');
  // res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, x-token, Accept");

  // Set to true if you need the website to include cookies in the requests sent
  // to the API (e.g. in case you use sessions)
  //res.setHeader('Access-Control-Allow-Credentials', true);

  next();
});

//app.use(cors())

router(app, db);

// const options = {
//   key: fs.readFileSync("ssl/cert.key"),
//   cert: fs.readFileSync("ssl/cert.crt"),
//   passphrase,
// };

const PORT = 9980;

// db.sequelize.sync().then(() => {
//   https
//     .createServer(options, app)
//     .listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
// });

db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log("Server listening on port:", PORT);
  });
});
